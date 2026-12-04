const input = await Bun.file("src/3/input.txt").text()

const part1 = () => {
    const grid = input.split("\n")

    let count = 0
    for (let x = 0; x < grid[0]?.length! - 1; x++) {
        for (let y = 0; y < grid.length; y++) {
            if (grid[x]![y] === ".") {
                continue
            }
            for (let x2 = x + 1; x2 < grid[0]?.length!; x2++) {
                if (grid[x2]![y] === "#" && grid[x]![y + x2 - x] === "#" && grid[x2]![y + x2 - x] === "#") {
                    count++
                }
            }
        }
    }
    return count
}

const part2 = () => {
    const grid = input.split("\n")
    const gridWidth = grid[0]?.length!
    const gridHeight = grid.length

    let count = 0
    for (let x = 0; x < gridWidth - 1; x++) {
        for (let y = 0; y < gridHeight; y++) {
            if (grid[y]![x]! === ".") {
                continue
            }
            for (let x2 = x + 1; (y + x2 - x) < gridWidth && x2 < gridWidth; x2++) {
                for (let y2 = y; (y2 - y) <= x; y2++) {
                    if (grid[y2]?.[x2] === ".") {
                        continue
                    }
                    const dx = x2 - x
                    const dy = y2 - y
                    if (grid[y + dx]?.[x - dy] === "#" && grid[y2 + dx]?.[x2 - dy] === "#") {
                        count++
                    }
                }
            }
        }
    }

    return count
}

// console.log(part1())
console.log(part2())