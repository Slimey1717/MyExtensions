/**
 * Custom blocks
 */
//% weight=100 color=#0fbc11 icon=""
namespace noise {
    function fade(t: number): number {
        return t * t * t * (t * (t * 6 - 15) + 10)
    }

    function gradientAngle(seed: number, ix: number, iy: number): number {
        const n = Math.sin(ix * 127.1 + iy * 311.7 + seed * 74.7) * 43758.5453
        const fraction = n - Math.floor(n)
        return fraction * 2 * Math.PI
    }

    function dot(seed: number, ix: number, iy: number, dx: number, dy: number): number {
        const angle = gradientAngle(seed, ix, iy)
        return Math.cos(angle) * dx + Math.sin(angle) * dy
    }

    /**
     * Returns 2D Perlin-style noise for a seed and x/y coordinate.
     */
    //% block="noise with seed $seed at x $x y $y"
    //% seed.defl=0
    export function perlin(seed: number, x: number, y: number): number {
        const x0 = Math.floor(x)
        const y0 = Math.floor(y)
        const tx = x - x0
        const ty = y - y0

        const topLeft = dot(seed, x0, y0, tx, ty)
        const topRight = dot(seed, x0 + 1, y0, tx - 1, ty)
        const bottomLeft = dot(seed, x0, y0 + 1, tx, ty - 1)
        const bottomRight = dot(seed, x0 + 1, y0 + 1, tx - 1, ty - 1)

        const top = topLeft + fade(tx) * (topRight - topLeft)
        const bottom = bottomLeft + fade(tx) * (bottomRight - bottomLeft)

        return 1.4 * (top + fade(ty) * (bottom - top))
    }
}
