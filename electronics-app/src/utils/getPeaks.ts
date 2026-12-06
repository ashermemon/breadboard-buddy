export async function getPeaks(
  audioData: ArrayBuffer,
  bars = 24,
): Promise<number[]> {
  const ctx = new AudioContext();
  const decoded = await ctx.decodeAudioData(audioData.slice(0));
  ctx.close();

  const samples = decoded.getChannelData(0);
  const size = Math.floor(samples.length / bars);
  const peaks = Array.from({ length: bars }, (_, i) => {
    let max = 0;
    for (let j = i * size; j < (i + 1) * size; j++) {
      max = Math.max(max, Math.abs(samples[j]));
    }
    return max;
  });

  const loudest = Math.max(...peaks) || 1;
  return peaks.map((p) => Math.max(0.15, p / loudest));
}
