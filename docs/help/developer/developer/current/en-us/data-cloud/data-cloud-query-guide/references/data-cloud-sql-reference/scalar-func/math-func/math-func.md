---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28fc3702addb872f45e16e3cec2373ac9c2b739ebd00c08b5abeac0b6ff63b4d
title: Mathematical Functions and Operators
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/math-func/math-func.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/math-func.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85eb9c38b286e3531ce8473d6e6c115c5c7b10f09379341cf2567a71b517828c
products:
  - Data 360
---
# Mathematical Functions and Operators

Functions and operators for performing numeric calculations. Use mathematical functions to:

- **Perform arithmetic** with operators for addition, subtraction, multiplication, division, and more.
- **Round and truncate** values to integers or a set number of decimal places.
- **Compute powers, roots, and logarithms** for exponential and scaling calculations.
- **Convert angles and compute trigonometric values** for geometric calculations.

## Considerations

- Except where noted, a function returns the same data type as its argument or returns an error in case of failure.
- Many functions are provided in multiple forms with different argument types.
- Bitwise operators work only on integral data types. The other operators are available for all numeric data types.

For more information about supported types, see [Numeric Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/numeric.md).

## Operators

Perform arithmetic and bitwise operations:

- [Mathematical Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/math-operators.md) — Arithmetic and bitwise operators such as `+`, `-`, `*`, `/`, `%`, and `^`.

## Rounding and Truncation

Round or truncate numeric values:

- [CEIL / CEILING](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/ceil.md) — Round up to the nearest integer.
- [FLOOR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/floor.md) — Round down to the nearest integer.
- [ROUND](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/round.md) — Round to the nearest integer or to a number of decimal places.
- [TRUNC](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/trunc.md) — Truncate toward zero.

## Powers, Roots, and Logarithms

Compute exponential and scaling values:

- [CBRT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/cbrt.md) — Cube root.
- [EXP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/exp.md) — Raise `e` to a power.
- [LN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/ln.md) — Natural logarithm.
- [LOG](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/log.md) — Base 10 logarithm or logarithm to a specified base.
- [POWER](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/power.md) — Raise a number to a power.
- [SQRT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/sqrt.md) — Square root.

## Arithmetic Helpers

Perform division, sign, and value operations:

- [ABS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/abs.md) — Absolute value.
- [DIV](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/div.md) — Integer quotient of two numbers.
- [MOD](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/mod.md) — Remainder of a division.
- [SIGN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/sign.md) — Sign of a number.
- [WIDTH_BUCKET](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/width-bucket.md) — Assign a value to a histogram bucket.

## Constants and Random Values

Generate constants and pseudorandom numbers:

- [PI](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/pi.md) — The constant π.
- [RANDOM](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/random.md) — A pseudorandom value in the range 0.0 to 1.0.

## Angle Conversion and Trigonometry

Convert angles and compute trigonometric values:

- [DEGREES](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/degrees.md) — Convert radians to degrees.
- [RADIANS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/radians.md) — Convert degrees to radians.
- [Trigonometric Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/trigonometric-functions.md) — Sine, cosine, tangent, and their inverses.

## Related Documentation

- [Numeric Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/numeric.md)
- [Scalar Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/scalar-functions.md)
