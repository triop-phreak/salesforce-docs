---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c2a500d0699212f1a771e75826b905129a9a9e05dc8c7a53c2aa9a61386b936d
title: Data 360 SQL Functions for Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_calculated_insights_aggregates.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights_aggregates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9e9871db1336ea68aeba4a0383ec36f5dff06019ee7b227e99aff58d9039ddb
description: Use the Data 360 SQL functions that calculated insights support.
products:
  - Data 360
release: "264"
---
# Data 360 SQL Functions for Insights

Use the Data 360 SQL functions that calculated insights support.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Streaming and real-time insights support only the SUM and COUNT aggregate functions.

This list includes the functions that the Data 360 SQL support matrix marks as supported for Data 360 apps. For syntax and examples, see the function’s page in the [Data 360 SQL Reference](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/data-cloud-sql-context.html). To rewrite a Legacy SQL calculated insight, see [Migrate Legacy SQL Calculated Insights to Data 360 SQL](https://help.salesforce.com/s/articleView?id=data.c360_a_ci_legacy_sql_migration.htm&release=264.0.0&type=5 "Use the migration process and function mapping to rewrite a Legacy SQL calculated insight with Data 360 SQL.").

## Aggregate Functions

| Function | Description |
| --- | --- |
| [ANY\_VALUE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/any-value.html) | Returns an arbitrary value from the set of input values. The result is non-deterministic. |
| [APPROX\_COUNT\_DISTINCT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/approx-count-distinct.html) | Computes an approximation of the count of distinct values with a specified expected relative error. |
| [AVG](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/avg.html) | Computes the average (arithmetic mean) of all input values. |
| [BIT\_AND](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/bit-and.html) | Computes the bitwise AND of all non-null input values. |
| [BIT\_OR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/bit-or.html) | Computes the bitwise OR of all non-null input values. |
| [BOOL\_AND](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/bool-and.html) | Returns true if all input values are true; otherwise returns false. |
| [BOOL\_OR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/bool-or.html) | Returns true if at least one input value is true; otherwise returns false. |
| [COUNT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/count.html) | Counts the number of input rows or non-null values. |
| [COVAR\_POP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/covar-pop.html) | Computes the population covariance between two sets of values. |
| [COVAR\_SAMP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/covar-samp.html) | Computes the sample covariance between two sets of values. |
| [EVERY](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/every.html) | Returns true if all input values are true; otherwise returns false. Equivalent to BOOL\_AND. |
| [FILTER Clause](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/filter-clause.html) | Filters which rows are passed to an aggregate function based on a condition. |
| [GROUPING](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/grouping.html) | Returns a bit mask indicating which GROUP BY expressions aren't included in the current grouping set. |
| [MAX](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/max.html) | Returns the maximum value of an expression across all input values. |
| [MIN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/min.html) | Returns the minimum value of an expression across all input values. |
| [PERCENTILE\_CONT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/percentile-cont.html) | Computes a continuous percentile, interpolating between adjacent input values if needed. |
| [PERCENTILE\_DISC](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/percentile-disc.html) | Computes a discrete percentile, returning the first input value whose position in the ordering equals or exceeds the specified fraction. |
| [STDDEV\_POP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/stddev-pop.html) | Computes the population standard deviation of input values. |
| [STDDEV/STDDEV\_SAMP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/stddev.html) | Computes the sample standard deviation of input values. |
| [SUM](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/sum.html) | Computes the sum of all input values. |

## Conditional Expressions

| Function | Description |
| --- | --- |
| [CASE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/case.html) | A generic conditional expression, similar to if/else statements in other programming languages. |
| [COALESCE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/coalesce.html) | Returns the first of its arguments that isn't null. |
| [GREATEST and LEAST](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/greatest-least.html) | Returns the largest or smallest value from a list of expressions. |
| [NULLIF](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/nullif.html) | Returns null when two values are equal. |

## Date/Time Functions

| Function | Description |
| --- | --- |
| [CURRENT\_DATE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/current-date.html) | Returns the current date, based on the start of the current statement. |
| [CURRENT\_TIME](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/current-time.html) | Returns the current time of day, including the time zone, based on the start of the current statement. |
| [CURRENT\_TIMESTAMP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/current-timestamp.html) | Returns the current date and time, including the time zone, based on the start of the current statement. |
| [DATE\_ADD](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/date-add.html) | Adds a multiple of the specified date unit to a date or timestamp. |
| [DATE\_TRUNC](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/date-trunc.html) | Truncates a timestamp, timestamp with time zone, or interval to a specified precision, such as hour, day, or month. |
| [DATEDIFF](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datediff.html) | Calculates the difference between two timestamps in the specified unit. |
| [DAY](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/day.html) | Returns the day field from a timestamp or interval. |
| [EXTRACT and DATE\_PART](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/extract.html) | Retrieves a subfield, such as the year or hour, from a date, time, timestamp, or interval value. |
| [HOUR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/hour.html) | Returns the hour field from a timestamp or interval. |
| [MAKE\_DATE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/make-date.html) | Creates a date from year, month, and day fields. |
| [MINUTE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/minute.html) | Returns the minute field from a timestamp or interval. |
| [MONTH](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/month.html) | Returns the month field from a timestamp or interval. |
| [NOW](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/now.html) | Returns the current date and time with time zone, based on the start of the current statement. |
| [QUARTER](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/quarter.html) | Returns the quarter field from a timestamp. |
| [SECOND](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/second.html) | Returns the seconds field from a timestamp or interval. |
| [TO\_TIMESTAMP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-to-timestamp.html) | Converts a Unix epoch, the number of seconds since 1970-01-01 00:00:00+00, to a timestamp. |
| [WEEK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/week.html) | Returns the ISO 8601 week number from a timestamp. |
| [YEAR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/year.html) | Returns the year field from a timestamp or interval. |

## Formatting Functions

| Function | Description |
| --- | --- |
| [FORMAT\_NUMBER](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/format-number.html) | Converts a numeric value to a formatted string using a pattern syntax. |
| [TO\_DATE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/to-date.html) | Converts a string to a date value by interpreting it according to the specified format pattern. |
| [TO\_TIMESTAMP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/to-timestamp.html) | Converts a formatted string to a timestamp with time zone value according to the supplied format pattern. |

## Mathematical Functions

| Function | Description |
| --- | --- |
| [ABS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/abs.html) | Returns the absolute value of a number. |
| [CBRT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/cbrt.html) | Returns the cube root of a number. |
| [CEIL / CEILING](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/ceil.html) | Returns the nearest integer greater than or equal to the argument. CEILING is an alias for CEIL. |
| [DEGREES](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/degrees.html) | Converts a value in radians to degrees. |
| [DIV](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/div.html) | Returns the integer quotient of two numbers. |
| [EXP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/exp.html) | Returns the exponential value of a number (e raised to the given power). |
| [FLOOR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/floor.html) | Returns the nearest integer less than or equal to the argument. |
| [LN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/ln.html) | Returns the natural logarithm of a number. |
| [LOG](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/log.html) | Returns the base 10 logarithm of a number, or the logarithm to a specified base. |
| [MOD](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/mod.html) | Returns the remainder of a division. |
| [PI](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/pi.html) | Returns the constant π. |
| [POWER](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/power.html) | Returns a number raised to the power of another number. |
| [RADIANS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/radians.html) | Converts a value in degrees to radians. |
| [RANDOM](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/random.html) | Returns a pseudorandom value in the range 0.0 (inclusive) to 1.0 (exclusive). |
| [ROUND](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/round.html) | Rounds a value to the nearest integer, or to a specified number of decimal places. |
| [SIGN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/sign.html) | Returns the sign of a number: -1 for negative, 0 for zero, or +1 for positive. |
| [SQRT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/sqrt.html) | Returns the square root of a number. |
| [Trigonometric Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/trigonometric-functions.html) | Compute trigonometric values. All arguments are in radians. |
| [WIDTH\_BUCKET](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/width-bucket.html) | Returns the bucket number to which an operand is assigned in a histogram of equal-width buckets. |

## Set Returning Functions

| Function | Description |
| --- | --- |
| [generate\_series (Numerical)](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/generate-series.html) | Generates a series of numeric values, from a start value to a stop value with a given step size. |
| [generate\_series (Time-based)](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/generate-series-time.html) | Generates a series of time-based values, from a start value to a stop value with a given step size. |

## String Functions

| Function | Description |
| --- | --- |
| [ASCII](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/ascii.html) | Returns the ASCII code of the first character of a string. For UTF-8, returns the Unicode code point. |
| [BIT\_LENGTH](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/bit-length.html) | Returns the number of bits in a string. |
| [BTRIM](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/btrim.html) | Removes specified characters from both the start and end of a string. |
| [CHAR\_LENGTH / CHARACTER\_LENGTH](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/char-length.html) | Returns the number of characters in a string. |
| [CONCAT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/concat.html) | Concatenates the text representations of all arguments, ignoring null values. |
| [CONTAINS / ICONTAINS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/contains.html) | Checks whether a string contains a specified substring or character value. ICONTAINS performs a case-insensitive comparison. |
| [DECODE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/decode.html) | Decodes binary data from a textual representation. |
| [ENCODE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/encode.html) | Encodes binary data into a textual representation. |
| [ENDS\_WITH](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/ends-with.html) | Returns true if a string ends with a specified suffix. |
| [INITCAP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/initcap.html) | Converts the first letter of each word to uppercase and the rest to lowercase. |
| [LEFT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/left.html) | Returns the first n characters from a string. |
| [LENGTH](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/length.html) | Returns the number of characters in a string. |
| [LOWER](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/lower.html) | Converts a string to lowercase. |
| [LPAD](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/lpad.html) | Prepends padding to a string on the left to a specified length. |
| [LTRIM](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/ltrim.html) | Removes specified characters from the start of a string. |
| [MD5](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/md5.html) | Calculates the MD5 hash of data, returning the result in hexadecimal. |
| [OCTET\_LENGTH](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/octet-length.html) | Returns the number of bytes in a string. |
| [POSITION](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/position.html) | Returns the location of a substring within a string. |
| [REPEAT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/repeat.html) | Repeats a string a specified number of times. |
| [REPLACE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/replace.html) | Replaces all occurrences of a substring with another substring. |
| [REVERSE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/reverse.html) | Returns a string with characters in reverse order. |
| [RIGHT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/right.html) | Returns the last n characters from a string. |
| [RPAD](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/rpad.html) | Pads a string on the right to a specified length. |
| [RTRIM](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/rtrim.html) | Removes specified characters from the end of a string. |
| [SHA256](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/sha256.html) | Calculates the SHA-256 hash of data, returning the result as binary data. |
| [SPACE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/space.html) | Returns a string of whitespace characters of the specified length. |
| [SPLIT\_PART](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/split-part.html) | Splits a string on a delimiter and returns the specified field. |
| [STARTS\_WITH](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/starts-with.html) | Returns true if a string starts with a specified prefix. |
| [STRPOS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/strpos.html) | Returns the location of a substring within a string. |
| [SUBSTR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/substr.html) | Extracts a substring from a string. |
| [SUBSTRING](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/substring.html) | Extracts a substring from a string starting at a specified position. |
| [TO\_BASE64](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/to-base64.html) | Converts data to its equivalent base64 representation. |
| [TRIM](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/trim.html) | Removes specified characters from the start, end, or both ends of a string. |
| [UPPER](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/upper.html) | Converts a string to uppercase. |

## Pattern Matching Functions

| Function | Description |
| --- | --- |
| [REGEXP\_COUNT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/regexp-count.html) | Returns the number of times a regular expression pattern occurs in a string. |
| [REGEXP\_INSTR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/regexp-instr.html) | Returns the position of the first substring matching a regular expression pattern. |
| [REGEXP\_LIKE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/regexp-like.html) | Returns true if the string matches the regular expression pattern. |
| [REGEXP\_REPLACE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/regexp-replace.html) | Replaces substrings matching a regular expression pattern with a replacement string. |
| [REGEXP\_SUBSTR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/regexp-substr.html) | Returns the substring matching a regular expression pattern. |

## Subquery Comparisons

| Function | Description |
| --- | --- |
| [ALL](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/all.html) | Tests whether a comparison between an expression and every row of a subquery is true, returning a boolean result. |
| [ANY / SOME](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/any-some.html) | Tests whether a comparison between an expression and any row of a subquery is true, returning a boolean result. |
| [EXISTS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/exists.html) | Tests whether a subquery returns any rows, returning a boolean result. |
| [IN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/subquery-in.html) | Tests whether an expression matches any row returned by a subquery, returning a boolean result. |
| [NOT IN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/not-in.html) | Tests whether an expression differs from every row returned by a subquery, returning a boolean result. |

## Window Functions

| Function | Description |
| --- | --- |
| [CUME\_DIST](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/cume-dist.html) | Returns the cumulative distribution of a value within a group. |
| [DENSE\_RANK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/dense-rank.html) | Returns the rank of the current row without gaps in the ranking sequence. |
| [FIRST\_VALUE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/first-value.html) | Returns a value evaluated at the first row of the window frame. |
| [LAG](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/lag.html) | Returns a value from a row before the current row in the partition. |
| [LAST\_VALUE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/last-value.html) | Returns a value evaluated at the last row of the window frame. |
| [LEAD](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/lead.html) | Returns a value from a row after the current row in the partition. |
| [NTH\_VALUE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/nth-value.html) | Returns a value evaluated at a specified row of the window frame. |
| [NTILE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/ntile.html) | Divides the rows of a partition into a specified number of groups. |
| [PERCENT\_RANK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/percent-rank.html) | Returns the relative rank of the current row within a group. |
| [RANK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/rank.html) | Returns the rank of the current row with gaps after peer rows. |
| [ROW\_NUMBER](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/row-number.html) | Returns the sequential number of the current row within a partition. |

## Type Conversions

| Function | Description |
| --- | --- |
| [Type Conversions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/type-conversion.html) | Convert from one data type to another using CAST or TRY\_CAST. |