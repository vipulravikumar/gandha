// One 100 ms step in the classroom model. Progress is not a physical yield.
export function tick(previous,heat,cooling) {

  if(previous.progress>=100) return previous

  const target = Math.min(100,28+heat*1.08)

  const nextTemperature =
    previous.temperature<target
      ? Math.min(target,previous.temperature+.1+heat*.012)
      : Math.max(target,previous.temperature-.5)

  const hotTicks = nextTemperature>=95 ? (previous.hotTicks || 0)+1 : 0
  const rate = previous.temperature>=95 && nextTemperature>=95 && hotTicks>18
    ? .64*(heat/100)*(cooling/100)
    : 0

  const nextProgress = Math.min(
    100,previous.progress+rate
  )

  return {
    temperature:nextTemperature, hotTicks,
    progress:nextProgress,
    elapsed:previous.elapsed+.1
  }
}
