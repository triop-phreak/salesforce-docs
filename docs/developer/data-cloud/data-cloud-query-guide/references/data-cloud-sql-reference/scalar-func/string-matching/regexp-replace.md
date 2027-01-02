---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4df21458f248dbad116ff7470a1b13254302aad91b861edf0ca1d11a9b2014b4
title: REGEXP_REPLACE
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/string-matching/regexp-replace.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/regexp-replace.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e5974611590838c16d112e4ae52cb5c2f240feb42da5d9f2859978af9617f02
products:
  - Data 360
---
# `REGEXP_REPLACE`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API [Partial](#considerations) Data 360 Apps

Replaces substrings matching a regular expression pattern with a replacement string.

## Syntax

```sql
regexp_replace(<string>, <pattern>, <replacement> [, flags])
```

## Arguments

### Required

- `<string>`: The source string.
- `<pattern>`: The regular expression pattern to match.
- `<replacement>`: The replacement string.

### Optional

- `flags`: A string of option flags that modify matching behavior. Flags can be combined (for example, `'gi'`).

## Flags

| Flag | Description                                                  |
| :--- | :----------------------------------------------------------- |
| `g`  | Global replacement — replace all matches, not just the first |
| `i`  | Case-insensitive matching                                    |

## Returns

Returns a text value with matching substrings replaced.

## Considerations

- **Data 360 Apps:** The `flags` argument must include `g`. Replacing only the first match isn't supported.
- The replacement string can contain `\N` (where N is 1-9) to insert captured groups from the pattern, or `\0` to insert the entire match. Use `\\` for a literal backslash.
- By default, replaces only the first occurrence. Use the `g` flag for global replacement.
- Case-insensitive matching can also come from the query's collation; the `i` flag applies regardless of collation.
- For detailed regex syntax, see [Regular Expression Syntax](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/string-matching.md#regular-expression-syntax).

## Examples

### Basic Replacement

Replace digits with a placeholder.

```sql
SELECT regexp_replace('foo123bar', '\d+', 'X') AS result;
```

Returns `'fooXbar'`.

### Using Captured Groups

Use captured groups in the replacement.

```sql
SELECT regexp_replace('John Smith', '(\w+) (\w+)', '\2, \1') AS result;
```

Returns `'Smith, John'`.

### Remove Patterns

Remove matching patterns by replacing with empty string.

```sql
SELECT regexp_replace('Hello   World', '\s+', ' ') AS result;
```

Returns `'Hello World'` with multiple spaces reduced to one.

### Global Replacement

Replace all occurrences using the `g` flag.

```sql
SELECT regexp_replace('a1b2c3', '[0-9]', '#', 'g') AS result;
```

Returns `'a#b#c#'`.

### Case-Insensitive Replacement

Use the `i` flag for case-insensitive matching.

```sql
SELECT regexp_replace('Thomas', '.[mN]A.', 'M', 'i') AS result;
```

Returns `'ThM'`.

## Related Documentation

- [REPLACE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/string-func/replace.md)
- [REGEXP_SUBSTR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/regexp-substr.md)
- [Regular Expression Syntax](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/string-matching.md#regular-expression-syntax)
