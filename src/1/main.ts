const input = await Bun.file("src/1/input.txt").text()

const part1 = () => {
    const ids = input.split("\n")
    const frequencies = ids.reduce((prev: Record<string, number>, curr) => {
        if (prev[curr] === undefined) {
            prev[curr] = 0
        }
        prev[curr] = prev[curr] + 1
        return prev
    }, {})
    return Object.entries(frequencies).sort(([_, a], [__, b]) => {
        return b - a
    }).slice(0, 3).reduce((prev, curr) => {
        const freq = curr[0]
        return prev * Number(freq)
    }, 1)
}

const part2 = () => {
    const ids = input.split("\n")
    const frequencies = ids.reduce((prev: Record<string, number>, curr) => {
        if (prev[curr] === undefined) {
            prev[curr] = 0
        }
        prev[curr] = prev[curr] + 1
        return prev
    }, {})
    return Object.entries(frequencies).sort(([_, a], [__, b]) => {
        return b - a
    }).slice(-3).reduce((prev, curr) => {
        const freq = curr[0]
        return prev * Number(freq)
    }, 1)
}

console.log(part1())
console.log(part2())