/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number[][]}
 */
var shiftGrid = function(grid, k) {
    let all=[]
    let m=grid.length
    let n=grid[0].length
    for(let i=0;i<grid.length;i++){
        for(let j=0;j<n;j++){
            all.push(grid[i][j])
        }
    }

 let total = m * n;
    k = k % total;

    for (let l = 0; l < k; l++) {
        let last = all.pop();
        all.unshift(last);
    }

    let result = [];

    for (let i = 0; i < m; i++) {
        result.push(all.slice(i * n, (i + 1) * n));
    }

    return result;
};