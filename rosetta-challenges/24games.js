function solve24(numStr) {
  const nums = numStr.split("").map(Number);
  const operators = ["+", "-", "*", "/"];

  function calculate(a, b, op) {
    switch (op) {
      case "+":
        return a + b;
      case "-":
        return a - b;
      case "*":
        return a * b;
      case "/":
        return b !== 0 ? a / b : null;
    }
  }

  function permutations(arr) {
    if (arr.length === 1) return [arr];

    let result = [];

    for (let i = 0; i < arr.length; i++) {
      const remaining = arr.filter((_, j) => j !== i);

      for (const p of permutations(remaining)) {
        result.push([arr[i], ...p]);
      }
    }

    return result;
  }

  const allPermutations = permutations(nums);

  for (const [a, b, c, d] of allPermutations) {
    for (const op1 of operators) {
      for (const op2 of operators) {
        for (const op3 of operators) {
          const expressions = [
            [
              `((${a}${op1}${b})${op2}${c})${op3}${d}`,
              calculate(calculate(calculate(a, b, op1), c, op2), d, op3),
            ],

            [
              `(${a}${op1}(${b}${op2}${c}))${op3}${d}`,
              calculate(calculate(a, calculate(b, c, op2), op1), d, op3),
            ],

            [
              `${a}${op1}((${b}${op2}${c})${op3}${d})`,
              calculate(a, calculate(calculate(b, c, op2), d, op3), op1),
            ],

            [
              `${a}${op1}(${b}${op2}(${c}${op3}${d}))`,
              calculate(a, calculate(b, calculate(c, d, op3), op2), op1),
            ],

            [
              `(${a}${op1}${b})${op2}(${c}${op3}${d})`,
              calculate(calculate(a, b, op1), calculate(c, d, op3), op2),
            ],
          ];

          for (const [expression, value] of expressions) {
            if (value !== null && Math.abs(value - 24) < 1e-9) {
              return expression;
            }
          }
        }
      }
    }
  }

  return "no solution exists";
}

console.log(solve24("1234"));
