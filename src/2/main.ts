const input = await Bun.file("src/2/input.txt").text()

const getWaypointNum = (waypoint: string) => {
    switch (waypoint) {
        case 'r': return 0
        case 'o': return 1
        case 'y': return 2
        case 'g': return 3
        case 'b': return 4
        case 'v': return 5
        default: throw new Error("Unsupported waypoint")
    }
}

const part1 = () => {
    let sum = 0
    let pos = 0
    for (const c of input) {
        const next = getWaypointNum(c)
        const step = ((((next - pos) % 6) + 6) % 6) || 6
        sum += step
        pos = (pos + step) % 6
    }
    return sum
}

const part2 = () => {
    const waypointCount = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
    let programLength = 0
    for (const c of input) {
        const num = getWaypointNum(c)
        waypointCount[num] = waypointCount[num] + 1
        programLength++
    }
    const furthestWaypoints = Object.entries(waypointCount).reduce((prev: Record<string, number[]>, [w]) => {
        const points = []
        for (let i = 0; i < 5; i++) {
            points.push((((Number(w) - i) % 6) + 6) % 6)
        }
        prev[w] = points
        return prev
    }, {})

    let pos = 0
    let sum = 0
    while (programLength > 0) {
        const next = furthestWaypoints[pos]?.find((w) =>
            waypointCount[w as 1 | 2 | 3 | 4 | 5] > 0
        ) as 1 | 2 | 3 | 4 | 5 | undefined
        if (next === undefined) {
            throw new Error("unexpected undefined")
        }

        waypointCount[next] = waypointCount[next] - 1
        programLength--

        const step = ((((next - pos) % 6) + 6) % 6) || 6
        sum += step
        pos = (pos + step) % 6
    }

    return sum
}

console.log(part1())
console.log(part2())