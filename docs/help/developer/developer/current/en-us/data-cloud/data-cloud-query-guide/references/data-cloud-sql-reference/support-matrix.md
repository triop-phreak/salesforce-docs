---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ea5c79b9b3679309576ff55f5492317c5755b43aedae0dacbd4b493f61dd6e32
title: Function and Operator Support Matrix
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/support-matrix.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/support-matrix.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9af4e0301d9e6abea698d6fa2f946943e01a852fb0bae2e778b0ddca688d98d8
products:
  - Data 360
---
# Function and Operator Support Matrix

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

This page lists every supported SQL function and operator, grouped by category, and shows which of the three Data 360 SQL interfaces includes it:

- **Data 360 SQL**: The Data 360 Query API and JDBC/ODBC drivers.
- **Data 360 Apps**: Calculated Insights and Data Transforms.
- **Tableau Hyper API**: The Tableau Hyper API.

Support values in the tables mean:

- ✅ **Supported**
- **Partial**: Some argument types, argument values, or function variants aren't supported. Select the linked Partial text to view restrictions in the function or operator page's Considerations section.
- ❌ **Unsupported**

### Aggregate Functions

| Function/Operator                                                                  | Data 360 SQL |                      Data 360 Apps                       | Tableau Hyper API |
| :--------------------------------------------------------------------------------- | :----------: | :------------------------------------------------------: | :---------------: |
| [ANY_VALUE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/any-value.md)                                         |      ✅      |                            ✅                            |        ✅         |
| [APPROX_COUNT_DISTINCT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/approx-count-distinct.md)                 |      ✅      |                            ✅                            |        ✅         |
| [ARRAY_AGG](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/array-agg.md)                                         |      ✅      |                            ❌                            |        ✅         |
| [AVG](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/avg.md)                                                     |      ✅      |                            ✅                            |        ✅         |
| [BIT_AND](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/bit-and.md)                                             |      ✅      |                            ✅                            |        ✅         |
| [BIT_OR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/bit-or.md)                                               |      ✅      |                            ✅                            |        ✅         |
| [BOOL_AND](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/bool-and.md)                                           |      ✅      |                            ✅                            |        ✅         |
| [BOOL_OR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/bool-or.md)                                             |      ✅      |                            ✅                            |        ✅         |
| [CORR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/corr.md)                                                   |      ✅      |                            ❌                            |        ✅         |
| [COUNT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/count.md)                                                 |      ✅      |                            ✅                            |        ✅         |
| [COVAR_POP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/covar-pop.md)                                         |      ✅      | [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/covar-pop.md#considerations)  |        ✅         |
| [COVAR_SAMP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/covar-samp.md)                                       |      ✅      | [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/covar-samp.md#considerations) |        ✅         |
| [EVERY](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/bool-and.md)                                              |      ✅      |                            ✅                            |        ✅         |
| [FILTER Clause](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/filter-clause.md)                                 |      ✅      |                            ✅                            |        ✅         |
| [FIRST_VALUE (ordered-set aggregate)](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/first-value-ordered-set.md) |      ✅      |                            ❌                            |        ✅         |
| [GROUPING](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/grouping.md)                                           |      ✅      |                            ✅                            |        ✅         |
| [JSON_ARRAYAGG](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/json-arrayagg.md)                                 |      ✅      |                            ❌                            |        ✅         |
| [KURTOSIS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/kurtosis.md)                                           |      ✅      |                            ❌                            |        ✅         |
| [LISTAGG](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/listagg.md)                                             |      ✅      |                            ❌                            |        ✅         |
| [MAX_BY](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/max-by.md)                                               |      ✅      |                            ❌                            |        ✅         |
| [MAX](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/max.md)                                                     |      ✅      |                            ✅                            |        ✅         |
| [MIN_BY](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/min-by.md)                                               |      ✅      |                            ❌                            |        ✅         |
| [MIN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/min.md)                                                     |      ✅      |                            ✅                            |        ✅         |
| [MODE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/mode.md)                                                   |      ✅      |                            ❌                            |        ✅         |
| [PERCENTILE_CONT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/percentile-cont.md)                             |      ✅      |                            ✅                            |        ✅         |
| [PERCENTILE_DISC](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/percentile-disc.md)                             |      ✅      |                            ✅                            |        ✅         |
| [SKEWNESS_POP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/skewness-pop.md)                                   |      ✅      |                            ❌                            |        ✅         |
| [SKEWNESS_SAMP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/skewness-samp.md)                                 |      ✅      |                            ❌                            |        ✅         |
| [STDDEV_POP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/stddev-pop.md)                                       |      ✅      |                            ✅                            |        ✅         |
| [STDDEV/STDDEV_SAMP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/stddev.md)                                   |      ✅      |                            ✅                            |        ✅         |
| [SUM](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/sum.md)                                                     |      ✅      |                            ✅                            |        ✅         |
| [VAR_POP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/var-pop.md)                                             |      ✅      |                            ❌                            |        ✅         |
| [VARIANCE/VAR_SAMP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate-func/variance.md)                                  |      ✅      |                            ❌                            |        ✅         |

### AI Functions

| Function/Operator                                                    | Data 360 SQL | Data 360 Apps | Tableau Hyper API |
| :------------------------------------------------------------------- | :----------: | :-----------: | :---------------: |
| [AI_CLASSIFY](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/ai-func/ai-classify.md)                  |      ✅      |      ❌       |        ❌         |
| [AI_GENERATE_TEXT (Beta)](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/ai-func/ai-generate-text.md) |      ✅      |      ❌       |        ❌         |
| [AI_SENTIMENT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/ai-func/ai-sentiment.md)                |      ✅      |      ❌       |        ❌         |

### Array Functions

| Function/Operator                                                                            | Data 360 SQL | Data 360 Apps | Tableau Hyper API |
| :------------------------------------------------------------------------------------------- | :----------: | :-----------: | :---------------: |
| [ARRAY_APPEND](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/array-func/array-append.md)                                     |      ✅      |      ❌       |        ✅         |
| [ARRAY_CAT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/array-func/array-cat.md)                                           |      ✅      |      ❌       |        ✅         |
| [ARRAY_COMPACT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/array-func/array-compact.md)                                   |      ✅      |      ❌       |        ✅         |
| [Array Constructor](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/array-func/array-constructor.md)                           |      ✅      |      ❌       |        ✅         |
| [ARRAY_CONTAINS_ANY](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/array-func/array-contains-any.md)                         |      ✅      |      ❌       |        ✅         |
| [ARRAY_CONTAINS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/array-func/array-contains.md)                                 |      ✅      |      ❌       |        ✅         |
| [ARRAY_DISTINCT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/array-func/array-distinct.md)                                 |      ✅      |      ❌       |        ✅         |
| [ARRAY_FILTER](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/array-func/array-filter.md)                                     |      ✅      |      ❌       |        ✅         |
| [ARRAY_GENERATE_SERIES (Time-based)](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/array-func/array-generate-series-time.md) |      ✅      |      ❌       |        ✅         |
| [ARRAY_GENERATE_SERIES (Numerical)](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/array-func/array-generate-series.md)       |      ✅      |      ❌       |        ✅         |
| [ARRAY_LENGTH](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/array-func/array-length.md)                                     |      ✅      |      ✅       |        ✅         |
| [ARRAY_POSITION](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/array-func/array-position.md)                                 |      ✅      |      ❌       |        ✅         |
| [ARRAY_POSITIONS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/array-func/array-positions.md)                               |      ✅      |      ❌       |        ✅         |
| [ARRAY_PREPEND](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/array-func/array-prepend.md)                                   |      ✅      |      ❌       |        ✅         |
| [ARRAY_REMOVE_AT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/array-func/array-remove-at.md)                               |      ✅      |      ❌       |        ✅         |
| [ARRAY_REMOVE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/array-func/array-remove.md)                                     |      ✅      |      ❌       |        ✅         |
| [Array Slice ([start:end])](./scalar-func/array-func/array-slice.md)                         |      ✅      |      ❌       |        ✅         |
| [ARRAY_SORT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/array-func/array-sort.md)                                         |      ✅      |      ❌       |        ✅         |
| [Array Element Access ([])](./scalar-func/array-func/array-subscript.md)                     |      ✅      |      ✅       |        ✅         |
| [ARRAY_TO_STRING](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/array-func/array-to-string.md)                               |      ✅      |      ✅       |        ✅         |
| [ARRAY_TRANSFORM](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/array-func/array-transform.md)                               |      ✅      |      ❌       |        ✅         |
| [BINARY_QUANTIZE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/array-func/binary-quantize.md)                               |      ✅      |      ❌       |        ✅         |
| [COSINE_SIMILARITY](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/array-func/cosine-similarity.md)                           |      ✅      |      ❌       |        ✅         |
| [DOT_PRODUCT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/array-func/dot-product.md)                                       |      ✅      |      ❌       |        ✅         |
| [HAMMING_SIMILARITY](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/array-func/hamming-similarity.md)                         |      ✅      |      ❌       |        ✅         |
| [Lambda Expressions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/lambda-expressions.md)                                                |      ✅      |      ❌       |        ✅         |
| [TRIM_ARRAY](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/array-func/trim-array.md)                                         |      ✅      |      ❌       |        ✅         |

### Comparison Operators and Predicates

| Function/Operator                                                                    | Data 360 SQL | Data 360 Apps | Tableau Hyper API |
| :----------------------------------------------------------------------------------- | :----------: | :-----------: | :---------------: |
| [ANY, SOME, and ALL](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/comparison-func/any-some-all-array.md)            |      ✅      |      ❌       |        ✅         |
| [BETWEEN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/comparison-func/between.md)                                  |      ✅      |      ✅       |        ✅         |
| [Comparison Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/comparison-func/comparison-operators.md)        |      ✅      |      ✅       |        ✅         |
| [IN and NOT IN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/comparison-func/in.md)                                 |      ✅      |      ✅       |        ✅         |
| [NULL and Boolean Predicates](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/comparison-func/null-bool-predicates.md) |      ✅      |      ✅       |        ✅         |

### Conditional Expressions

| Function/Operator                                                      | Data 360 SQL |                               Data 360 Apps                                | Tableau Hyper API |
| :--------------------------------------------------------------------- | :----------: | :------------------------------------------------------------------------: | :---------------: |
| [CASE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/conditional-func/case.md)                         |      ✅      |                                     ✅                                     |        ✅         |
| [COALESCE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/conditional-func/coalesce.md)                 |      ✅      |                                     ✅                                     |        ✅         |
| [GREATEST and LEAST](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/conditional-func/greatest-least.md) |      ✅      | [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/conditional-func/greatest-least.md#considerations) |        ✅         |
| [IFF](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/conditional-func/iff.md)                           |      ✅      |                                     ❌                                     |        ✅         |
| [NULLIF](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/conditional-func/nullif.md)                     |      ✅      |                                     ✅                                     |        ✅         |
| [NULLIFZERO](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/conditional-func/nullifzero.md)             |      ✅      |                                     ❌                                     |        ✅         |
| [NVL](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/conditional-func/nvl.md)                           |      ✅      |                                     ❌                                     |        ✅         |
| [ZEROIFNULL](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/conditional-func/zeroifnull.md)             |      ✅      |                                     ❌                                     |        ✅         |

### Currency Functions

| Function/Operator                                         | Data 360 SQL | Data 360 Apps | Tableau Hyper API |
| :-------------------------------------------------------- | :----------: | :-----------: | :---------------: |
| [CONVERT_CURRENCY](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/convert-currency.md)     |      ✅      |      ✅       |        ✅         |
| [TRY_CONVERT_CURRENCY](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/convert-currency.md) |      ✅      |      ✅       |        ✅         |

### Date/Time Functions and Operators

| Function/Operator                                                                 | Data 360 SQL |                                  Data 360 Apps                                  | Tableau Hyper API |
| :-------------------------------------------------------------------------------- | :----------: | :-----------------------------------------------------------------------------: | :---------------: |
| [CURRENT_DATE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/current-date.md)                       |      ✅      |                                       ✅                                        |        ✅         |
| [CURRENT_TIME](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/current-time.md)                       |      ✅      |                                       ✅                                        |        ✅         |
| [CURRENT_TIMESTAMP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/current-timestamp.md)             |      ✅      |                                       ✅                                        |        ✅         |
| [DATE_ADD](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/date-add.md)                               |      ✅      |                                       ✅                                        |        ✅         |
| [DATE_TRUNC](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/date-trunc.md)                           |      ✅      |       [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/date-trunc.md#considerations)       |        ✅         |
| [DATEDIFF](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/datediff.md)                               |      ✅      |        [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/datediff.md#considerations)        |        ✅         |
| [Date/Time Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/datetime-operators.md)          |      ✅      |   [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/datetime-operators.md#considerations)   |        ✅         |
| [DAY](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/day.md)                                         |      ✅      |                                       ✅                                        |        ✅         |
| [DAYNAME](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/dayname.md)                                 |      ✅      |                                       ❌                                        |        ✅         |
| [DAYOFWEEK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/dayofweek.md)                             |      ✅      |                                       ❌                                        |        ✅         |
| [EXTRACT and DATE_PART](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/extract.md)                   |      ✅      |        [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/extract.md#considerations)         |        ✅         |
| [Fiscal Calendar Options](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/fiscal-calendar-options.md) |      ✅      |                                       ❌                                        |        ✅         |
| [HOUR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/hour.md)                                       |      ✅      |                                       ✅                                        |        ✅         |
| [JUSTIFY_DAYS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/justify-days.md)                       |      ✅      |                                       ❌                                        |        ✅         |
| [JUSTIFY_HOURS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/justify-hours.md)                     |      ✅      |                                       ❌                                        |        ✅         |
| [JUSTIFY_INTERVAL](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/justify-interval.md)               |      ✅      |                                       ❌                                        |        ✅         |
| [Localized Week Options](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/localized-week-options.md)   |      ✅      | [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/localized-week-options.md#considerations) |        ✅         |
| [MAKE_DATE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/make-date.md)                             |      ✅      |                                       ✅                                        |        ✅         |
| [MAKE_TIME](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/make-time.md)                             |      ✅      |       [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/make-time.md#considerations)        |        ✅         |
| [MAKE_TIMESTAMP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/make-timestamp.md)                   |      ✅      |     [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/make-timestamp.md#considerations)     |        ✅         |
| [MINUTE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/minute.md)                                   |      ✅      |                                       ✅                                        |        ✅         |
| [MONTH](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/month.md)                                     |      ✅      |                                       ✅                                        |        ✅         |
| [MONTHNAME](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/monthname.md)                             |      ✅      |                                       ❌                                        |        ✅         |
| [NOW](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/current-timestamp.md)                           |      ✅      |                                       ✅                                        |        ✅         |
| [QUARTER](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/quarter.md)                                 |      ✅      |                                       ✅                                        |        ✅         |
| [SECOND](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/second.md)                                   |      ✅      |                                       ✅                                        |        ✅         |
| [SYSDATE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/sysdate.md)                                 |      ✅      |                                       ❌                                        |        ✅         |
| [TO_TIMESTAMP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/to-timestamp.md)                       |      ✅      |                                       ✅                                        |        ✅         |
| [WEEK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/week.md)                                       |      ✅      |                                       ✅                                        |        ✅         |
| [YEAR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/datetime-func/year.md)                                       |      ✅      |                                       ✅                                        |        ✅         |

### Formatting Functions

| Function/Operator                                                    | Data 360 SQL | Data 360 Apps | Tableau Hyper API |
| :------------------------------------------------------------------- | :----------: | :-----------: | :---------------: |
| [FORMAT_NUMBER](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/formatting-func/format-number.md)      |      ✅      |      ✅       |        ✅         |
| [TO_CHAR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/formatting-func/to-char.md)                  |      ✅      |      ❌       |        ✅         |
| [TO_DATE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/formatting-func/to-date.md)                  |      ✅      |      ✅       |        ✅         |
| [TO_TIMESTAMP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/formatting-func/to-timestamp-string.md) |      ✅      |      ✅       |        ✅         |

### JSON Functions

| Function/Operator                                     | Data 360 SQL | Data 360 Apps | Tableau Hyper API |
| :---------------------------------------------------- | :----------: | :-----------: | :---------------: |
| [JSON](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/json-func/json-constructor.md)   |      ✅      |      ❌       |        ✅         |
| [JSON_ARRAY](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/json-func/json-array.md)   |      ✅      |      ❌       |        ✅         |
| [JSON_OBJECT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/json-func/json-object.md) |      ✅      |      ❌       |        ✅         |
| [JSON_SCALAR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/json-func/json-scalar.md) |      ✅      |      ❌       |        ✅         |

### Logical Operators

| Function/Operator                             | Data 360 SQL | Data 360 Apps | Tableau Hyper API |
| :-------------------------------------------- | :----------: | :-----------: | :---------------: |
| [Logical Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/logical.md) |      ✅      |      ✅       |        ✅         |

### Mathematical Functions and Operators

| Function/Operator                                                             | Data 360 SQL |                      Data 360 Apps                       | Tableau Hyper API |
| :---------------------------------------------------------------------------- | :----------: | :------------------------------------------------------: | :---------------: |
| [ABS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/math-func/abs.md)                                         |      ✅      |                            ✅                            |        ✅         |
| [CBRT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/math-func/cbrt.md)                                       |      ✅      |                            ✅                            |        ✅         |
| [CEIL / CEILING](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/math-func/ceil.md)                             |      ✅      |                            ✅                            |        ✅         |
| [DEGREES](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/math-func/degrees.md)                                 |      ✅      |                            ✅                            |        ✅         |
| [DIV](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/math-func/div.md)                                         |      ✅      | [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/math-func/div.md#considerations) |        ✅         |
| [EXP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/math-func/exp.md)                                         |      ✅      |                            ✅                            |        ✅         |
| [FLOOR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/math-func/floor.md)                                     |      ✅      |                            ✅                            |        ✅         |
| [LN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/math-func/ln.md)                                           |      ✅      |                            ✅                            |        ✅         |
| [LOG](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/math-func/log.md)                                         |      ✅      |                            ✅                            |        ✅         |
| [Mathematical Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/math-func/math-operators.md)           |      ✅      |                            ✅                            |        ✅         |
| [MOD](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/math-func/mod.md)                                         |      ✅      |                            ✅                            |        ✅         |
| [PI](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/math-func/pi.md)                                           |      ✅      |                            ✅                            |        ✅         |
| [POWER](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/math-func/power.md)                                     |      ✅      |                            ✅                            |        ✅         |
| [RADIANS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/math-func/radians.md)                                 |      ✅      |                            ✅                            |        ✅         |
| [RANDOM](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/math-func/random.md)                                   |      ✅      |                            ✅                            |        ✅         |
| [ROUND](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/math-func/round.md)                                     |      ✅      |                            ✅                            |        ✅         |
| [SIGN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/math-func/sign.md)                                       |      ✅      |                            ✅                            |        ✅         |
| [SQRT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/math-func/sqrt.md)                                       |      ✅      |                            ✅                            |        ✅         |
| [Trigonometric Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/math-func/trigonometric-functions.md) |      ✅      |                            ✅                            |        ✅         |
| [TRUNC](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/math-func/trunc.md)                                     |      ✅      |                            ❌                            |        ✅         |
| [WIDTH_BUCKET](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/math-func/width-bucket.md)                       |      ✅      |                            ✅                            |        ✅         |

### Set Returning Functions

| Function/Operator                                                            | Data 360 SQL | Data 360 Apps | Tableau Hyper API |
| :--------------------------------------------------------------------------- | :----------: | :-----------: | :---------------: |
| [external](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/set-returning-func/external.md)                                 |      ❌      |      ❌       |        ✅         |
| [GENERATE_SERIES (Time-based)](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/set-returning-func/generate-series-time.md) |      ✅      |      ✅       |        ✅         |
| [GENERATE_SERIES (Numerical)](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/set-returning-func/generate-series.md)       |      ✅      |      ✅       |        ✅         |
| [REGEXP_MATCHES](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/set-returning-func/regexp-matches.md)                     |      ✅      |      ❌       |        ✅         |
| [result_scan](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/set-returning-func/result-scan.md)                           |      ✅      |      ❌       |        ❌         |
| [lookup_datagraph_json](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/set-returning-func/lookup-datagraph-json.md)      |      ✅      |      ❌       |        ❌         |
| [unnest](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/set-returning-func/unnest.md)                                     |      ✅      |      ❌       |        ✅         |

### String Functions and Operators

| Function/Operator                                                                    | Data 360 SQL |                           Data 360 Apps                           | Tableau Hyper API |
| :----------------------------------------------------------------------------------- | :----------: | :---------------------------------------------------------------: | :---------------: |
| [ASCII](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/ascii.md)                                          |      ✅      |                                ✅                                 |        ✅         |
| [BIT_LENGTH](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/bit-length.md)                                |      ✅      |                                ✅                                 |        ✅         |
| [BTRIM](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/btrim.md)                                          |      ✅      |                                ✅                                 |        ✅         |
| [CHAR_LENGTH / CHARACTER_LENGTH](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/char-length.md)           |      ✅      |                                ✅                                 |        ✅         |
| [CHR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/chr.md)                                              |      ✅      |                                ❌                                 |        ✅         |
| [CONCAT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/concat.md)                                        |      ✅      |                                ✅                                 |        ✅         |
| [String Concatenation Operator](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/concatenation-operator.md) |      ✅      |                                ✅                                 |        ✅         |
| [CONTAINS / ICONTAINS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/contains.md)                        |      ✅      |  [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/contains.md#considerations)  |        ✅         |
| [DECODE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/decode.md)                                        |      ✅      |                                ✅                                 |        ✅         |
| [ENCODE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/encode.md)                                        |      ✅      |                                ✅                                 |        ✅         |
| [ENDS_WITH](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/ends-with.md)                                  |      ✅      |                                ✅                                 |        ✅         |
| [INITCAP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/initcap.md)                                      |      ✅      |                                ✅                                 |        ✅         |
| [LEFT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/left.md)                                            |      ✅      |    [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/left.md#considerations)    |        ✅         |
| [LENGTH](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/length.md)                                        |      ✅      |                                ✅                                 |        ✅         |
| [LOWER](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/lower.md)                                          |      ✅      |                                ✅                                 |        ✅         |
| [LPAD](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/lpad.md)                                            |      ✅      |    [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/lpad.md#considerations)    |        ✅         |
| [LTRIM](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/ltrim.md)                                          |      ✅      |                                ✅                                 |        ✅         |
| [MD5](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/md5.md)                                              |      ✅      |                                ✅                                 |        ✅         |
| [OCTET_LENGTH](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/octet-length.md)                            |      ✅      |                                ✅                                 |        ✅         |
| [OVERLAY](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/overlay.md)                                      |      ✅      |                                ❌                                 |        ✅         |
| [POSITION](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/position.md)                                    |      ✅      |  [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/position.md#considerations)  |        ✅         |
| [QUOTE_IDENT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/quote-ident.md)                              |      ✅      |                                ❌                                 |        ✅         |
| [QUOTE_LITERAL](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/quote-literal.md)                          |      ✅      |                                ❌                                 |        ✅         |
| [REPEAT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/repeat.md)                                        |      ✅      |   [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/repeat.md#considerations)   |        ✅         |
| [REPLACE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/replace.md)                                      |      ✅      |                                ✅                                 |        ✅         |
| [REVERSE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/reverse.md)                                      |      ✅      |                                ✅                                 |        ✅         |
| [RIGHT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/right.md)                                          |      ✅      |   [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/right.md#considerations)    |        ✅         |
| [RPAD](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/rpad.md)                                            |      ✅      |    [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/rpad.md#considerations)    |        ✅         |
| [RTRIM](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/rtrim.md)                                          |      ✅      |                                ✅                                 |        ✅         |
| [SHA256](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/sha256.md)                                        |      ✅      |                                ✅                                 |        ✅         |
| [SPACE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/space.md)                                          |      ✅      |                                ✅                                 |        ✅         |
| [SPLIT_PART](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/split-part.md)                                |      ✅      | [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/split-part.md#considerations) |        ✅         |
| [SPLIT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/split.md)                                          |      ✅      |                                ❌                                 |        ✅         |
| [STARTS_WITH](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/starts-with.md)                              |      ✅      |                                ✅                                 |        ✅         |
| [STRPOS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/strpos.md)                                        |      ✅      |   [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/strpos.md#considerations)   |        ✅         |
| [SUBSTR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/substr.md)                                        |      ✅      |   [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/substr.md#considerations)   |        ✅         |
| [SUBSTRING](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/substring.md)                                  |      ✅      | [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/substring.md#considerations)  |        ✅         |
| [TO_BASE64](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/to-base64.md)                                  |      ✅      | [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/to-base64.md#considerations)  |        ✅         |
| [TO_HEX](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/to-hex.md)                                        |      ✅      |   [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/to-hex.md#considerations)   |        ✅         |
| [TRIM](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/trim.md)                                            |      ✅      |                                ✅                                 |        ✅         |
| [UPPER](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-func/upper.md)                                          |      ✅      |                                ✅                                 |        ✅         |

### String Pattern Matching

| Function/Operator                                                                  | Data 360 SQL |                               Data 360 Apps                               | Tableau Hyper API |
| :--------------------------------------------------------------------------------- | :----------: | :-----------------------------------------------------------------------: | :---------------: |
| [LIKE / ILIKE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-matching/like.md)                              |      ✅      |                                    ✅                                     |        ✅         |
| [Regular Expression Match Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-matching/regex-match.md) |      ✅      |                                    ✅                                     |        ✅         |
| [REGEXP_COUNT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-matching/regexp-count.md)                      |      ✅      |                                    ✅                                     |        ✅         |
| [REGEXP_INSTR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-matching/regexp-instr.md)                      |      ✅      |                                    ✅                                     |        ✅         |
| [REGEXP_LIKE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-matching/regexp-like.md)                        |      ✅      |                                    ✅                                     |        ✅         |
| [REGEXP_REPLACE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-matching/regexp-replace.md)                  |      ✅      | [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-matching/regexp-replace.md#considerations) |        ✅         |
| [REGEXP_SPLIT_TO_ARRAY](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-matching/regexp-split-to-array.md)    |      ✅      |                                    ❌                                     |        ✅         |
| [REGEXP_SUBSTR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/string-matching/regexp-substr.md)                    |      ✅      |                                    ✅                                     |        ✅         |

### Subquery Comparisons

| Function/Operator                                           | Data 360 SQL | Data 360 Apps | Tableau Hyper API |
| :---------------------------------------------------------- | :----------: | :-----------: | :---------------: |
| [ALL](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/subquery-comparison/all.md)             |      ✅      |      ✅       |        ✅         |
| [ANY / SOME](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/subquery-comparison/any-some.md) |      ✅      |      ✅       |        ✅         |
| [EXISTS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/subquery-comparison/exists.md)       |      ✅      |      ✅       |        ✅         |
| [IN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/subquery-comparison/subquery-in.md)      |      ✅      |      ✅       |        ✅         |
| [NOT IN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/subquery-comparison/not-in.md)       |      ✅      |      ✅       |        ✅         |

### Type Conversions

| Function/Operator                                    | Data 360 SQL |                       Data 360 Apps                        | Tableau Hyper API |
| :--------------------------------------------------- | :----------: | :--------------------------------------------------------: | :---------------: |
| [Type Conversions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/type-conversion.md) |      ✅      | [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/scalar-func/type-conversion.md#considerations) |        ✅         |

### Window Functions and Queries

| Function/Operator                                             | Data 360 SQL |                    Data 360 Apps                     | Tableau Hyper API |
| :------------------------------------------------------------ | :----------: | :--------------------------------------------------: | :---------------: |
| [CUME_DIST](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window-func/cume-dist.md)                       |      ✅      |                          ✅                          |        ✅         |
| [DENSE_RANK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window-func/dense-rank.md)                     |      ✅      |                          ✅                          |        ✅         |
| [FIRST_VALUE (window function)](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window-func/first-value.md) |      ✅      |                          ✅                          |        ✅         |
| [LAG](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window-func/lag.md)                                   |      ✅      |    [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window-func/lag.md#considerations)    |        ✅         |
| [LAST_VALUE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window-func/last-value.md)                     |      ✅      |                          ✅                          |        ✅         |
| [LEAD](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window-func/lead.md)                                 |      ✅      |   [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window-func/lead.md#considerations)    |        ✅         |
| [MODIFIED_RANK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window-func/modified-rank.md)               |      ✅      |                          ❌                          |        ✅         |
| [NTH_VALUE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window-func/nth-value.md)                       |      ✅      | [Partial](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window-func/nth-value.md#considerations) |        ✅         |
| [NTILE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window-func/ntile.md)                               |      ✅      |                          ✅                          |        ✅         |
| [PERCENT_RANK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window-func/percent-rank.md)                 |      ✅      |                          ✅                          |        ✅         |
| [RANK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window-func/rank.md)                                 |      ✅      |                          ✅                          |        ✅         |
| [ROW_NUMBER](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window-func/row-number.md)                     |      ✅      |                          ✅                          |        ✅         |
