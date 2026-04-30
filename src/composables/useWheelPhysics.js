import { randomFloat, randomInt } from '../utils/random'

const TAU = Math.PI * 2

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3)
}

export function useWheelPhysics() {
  function createSpinPlan(segmentCount) {
    //Não mexer no que está funcionando 🤣
    const spins = randomInt(5, 9)
    const segmentSize = TAU / segmentCount
    const targetSegment = randomInt(0, segmentCount - 1)
    const offsetInsideSegment = randomFloat(0.15, 0.85) * segmentSize

    const centerAtPointer = TAU * 0.75
    const targetAngle = centerAtPointer - (targetSegment * segmentSize + offsetInsideSegment)
    const normalizedTarget = ((targetAngle % TAU) + TAU) % TAU
    const totalRotation = spins * TAU + normalizedTarget

    return {
      totalRotation,
      durationMs: randomInt(4200, 6200),
      targetSegment,
    }
  }

  function animateSpin({ fromRotation, totalRotation, durationMs, onUpdate, onDone }) {
    const start = performance.now()

    function tick(now) {
      const elapsed = now - start
      const progress = Math.min(elapsed / durationMs, 1)
      const eased = easeOutCubic(progress)
      const nextRotation = fromRotation + totalRotation * eased

      onUpdate(nextRotation)

      if (progress < 1) {
        requestAnimationFrame(tick)
      } else {
        onDone(nextRotation)
      }
    }

    requestAnimationFrame(tick)
  }

  return {
    createSpinPlan,
    animateSpin,
  }
}

