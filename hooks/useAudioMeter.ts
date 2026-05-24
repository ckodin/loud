import { useCallback, useEffect, useRef, useState } from 'react';
import {
  useAudioRecorder,
  useAudioRecorderState,
  RecordingPresets,
  requestRecordingPermissionsAsync,
  getRecordingPermissionsAsync,
} from 'expo-audio';

const MIN_DB = 40;
const MAX_DB = 100;

// expo-audio metering returns values in range roughly -160 to 0 dBFS.
// We map that to a 40–100 dB display scale users can relate to.
// Rough calibration: -20 dBFS ≈ 75 dB SPL in a quiet room.
function mapDbFS(dbfs: number): number {
  const clamped = Math.max(-80, Math.min(0, dbfs));
  const mapped = 40 + ((clamped + 80) / 80) * 60;
  return Math.round(Math.max(MIN_DB, Math.min(MAX_DB, mapped)));
}

export function useAudioMeter() {
  const [isRecording, setIsRecording] = useState(false);
  const [peakDb, setPeakDb] = useState(MIN_DB);

  const recorder = useAudioRecorder({
    ...RecordingPresets.HIGH_QUALITY,
    isMeteringEnabled: true,
  });

  // RecorderState gives us metering + durationMillis, polled at 80ms
  const state = useAudioRecorderState(recorder, 80);

  const displayDb = state.metering !== undefined ? mapDbFS(state.metering) : MIN_DB;
  const durationSec = Math.floor((state.durationMillis ?? 0) / 1000);

  useEffect(() => {
    if (isRecording) {
      setPeakDb((p) => Math.max(p, displayDb));
    }
  }, [displayDb, isRecording]);

  const start = useCallback(async () => {
    setPeakDb(MIN_DB);
    const { granted } = await getRecordingPermissionsAsync();
    if (!granted) {
      const result = await requestRecordingPermissionsAsync();
      if (!result.granted) return false;
    }
    await recorder.prepareToRecordAsync();
    recorder.record();
    setIsRecording(true);
    return true;
  }, [recorder]);

  const stop = useCallback(async () => {
    await recorder.stop();
    setIsRecording(false);
    return durationSec;
  }, [recorder, durationSec]);

  return {
    isRecording,
    displayDb,
    peakDb,
    durationSec,
    start,
    stop,
  };
}
