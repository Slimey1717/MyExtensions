namespace World3D {
    /**
     * Get a string at x, y, z.
     */
    //% block
    export function getData(
        array: string[][][],
        x: number,
        y: number,
        z: number
    ): string {
        if (!array[x] || !array[x][y]) {
            return ""
        }
        return array[x][y][z] || ""
    }

    /**
     * Set a string at x, y, z.
     */
    //% block
    export function setData(
        array: string[][][],
        x: number,
        y: number,
        z: number,
        text: string
    ): void {
        if (!array[x]) {
            array[x] = []
        }
        if (!array[x][y]) {
            array[x][y] = []
        }
        array[x][y][z] = text
    }
}
