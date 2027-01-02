---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3bdc17e58f54569aa1fb8e60e4e1c0a461bc353f1b406b6989ee1d2474f6fcdd
title: REGEXP_SPLIT_TO_ARRAY
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/string-matching/regexp-split-to-array.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/regexp-split-to-array.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2874c407758de0d75eb406e85c790d9b992372e5f539c0c966f0a74aedc90c8
products:
  - Data 360
---
# `REGEXP_SPLIT_TO_ARRAY`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ❌ Data 360 Apps

Splits a string into an array using a regular expression pattern as the delimiter.

## Syntax

```sql
regexp_split_to_array(<string>, <pattern> [, flags])
```

## Arguments

### Required

- `<string>`: The input text string to split.
- `<pattern>`: The regular expression pattern to use as the delimiter.

### Optional

- `flags`: A string of option flags that modify matching behavior. Flags can be combined (for example, `'iq'`).

## Flags

| Flag | Description                                                           |
| :--- | :-------------------------------------------------------------------- |
| `i`  | Case-insensitive matching                                             |
| `c`  | Case-sensitive matching (default)                                     |
| `q`  | Treat the pattern as a literal string (disables regex metacharacters) |

## Returns

Returns an array of text values containing all substrings after splitting the input string using the pattern as a delimiter.

## Considerations

- **Empty input string**: Returns an array with a single empty string `[""]`.
- **Empty pattern**: Splits the string into individual characters, including Unicode characters.
- **Boundary matches**: When the pattern matches at the start or end of the string, empty strings are included in the result array.
- **Consecutive matches**: Empty strings appear between consecutive delimiter matches.
- **Invalid patterns**: Throws an error for invalid regex patterns (for example, unsupported lookbehind assertions, invalid quantifiers like `.*+`).
- **Unicode support**: Handles multi-byte Unicode characters correctly.
- For simple delimiters without regex features, consider using [SPLIT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/string-func/split.md) instead.
- For detailed regex syntax, see [Regular Expression Syntax](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/string-matching.md#regular-expression-syntax).

## Examples

### Split on Whitespace

Split a string on one or more whitespace characters.

```sql
SELECT regexp_split_to_array('First Last', '\s') AS result;
```

Returns `array['First', 'Last']`.

### Split on Multiple Delimiters

Split using a character class to match multiple delimiters.

```sql
SELECT regexp_split_to_array('abc123XYZ', '[0-9]') AS result;
```

Returns `array['abc', '', '', 'XYZ']`. Note the empty strings between consecutive digit matches.

```sql
SELECT regexp_split_to_array('abc123XYZ', '[0-9]+') AS result;
```

Returns `array['abc', 'XYZ']`. Note there are no empty strings between consecutive digit matches, because the digits were matched as a group.

### Empty Pattern Splits into Characters

An empty pattern splits the string into individual characters.

```sql
SELECT regexp_split_to_array('abc', '') AS result;
```

Returns `array['a', 'b', 'c']`.

```sql
SELECT regexp_split_to_array('aéé', '') AS result;
```

Returns `array['a', 'é', 'é']`. Unicode characters are handled correctly.

### Boundary Matches Include Empty Strings

When the pattern matches at the start or end, empty strings are included.

```sql
SELECT regexp_split_to_array('abab', 'ab') AS result;
```

Returns `array['', '', '']`. The pattern matches twice, creating three segments (all empty).

### Case-Insensitive Matching

Use the `i` flag for case-insensitive delimiter matching.

```sql
SELECT regexp_split_to_array('aBAb', 'ab', 'i') AS result;
```

Returns `array['', '', '']`.

### Literal Pattern with q Flag

Use the `q` flag to treat the pattern as a literal string, disabling regex metacharacters.

```sql
SELECT regexp_split_to_array('\d', '\d', 'q') AS result;
```

Returns `array['', '']`. Without the `q` flag, `\d` would match any digit.

### Combining Flags

Combine flags for case-insensitive literal matching.

```sql
SELECT regexp_split_to_array('acAc?', 'acac?', 'iq') AS result;
```

Returns `array['', '']`.

### Word Boundaries

Use word boundary anchors for precise matching.

```sql
SELECT regexp_split_to_array('cats and dogs', '\bcats\b') AS result;
```

Returns `array['', ' and dogs']`.

```sql
SELECT regexp_split_to_array('cats at the flat', '\bat\b') AS result;
```

Returns `array['cats ', ' the flat']`. Matches only the standalone word "at".

### Escaping Special Characters

Escape regex metacharacters to match them literally.

```sql
SELECT regexp_split_to_array('file.txt', 'file\.txt') AS result;
```

Returns `array['', '']`.

```sql
SELECT regexp_split_to_array('apples+oranges', 'apples\+oranges') AS result;
```

Returns `array['', '']`.

## Related Documentation

- [SPLIT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/string-func/split.md)
- [SPLIT_PART](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/string-func/split-part.md)
- [REGEXP_SUBSTR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/regexp-substr.md)
- [Regular Expression Syntax](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/string-matching.md#regular-expression-syntax)
