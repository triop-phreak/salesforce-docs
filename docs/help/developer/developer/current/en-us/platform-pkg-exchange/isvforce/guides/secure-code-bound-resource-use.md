---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0138daaf31070056e471fdb7b368747259b3f1e2617cbe4ddfa7372138776071
title: Bound Resource Use
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/secure-code-bound-resource-use.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/secure-code-bound-resource-use.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8894ae716ea782e03bbd5e7b0b00248dcf462e24197da3e1e7b1b94522565d06
products:
  - AppExchange
---

# Bound Resource Use

Operations that scale with input size can exhaust CPU, memory, or stack. Bound every operation that runs over user-controlled input.

## Use Linear-Time Regular Expressions

If your connector uses regex for parsing or validation, avoid patterns vulnerable to catastrophic backtracking. An attacker-controlled string against a vulnerable pattern can exhaust CPU.

**Do:** Use simple linear-time patterns with explicit length limits.

**Don't:** Use nested-quantifier patterns such as ^(a+)+$, ^(.+)+$, or unbounded repetition.


## Example
**Vulnerable**

```nolang
payload.text matches /^(a+)+$/
```

**Secure**

```nolang
payload.text matches /^[a-zA-Z0-9 _-]{1,128}$/
```

## Bound Operations on Large Data

If your connector handles large datasets, groupBy, orderBy, distinctBy, and nested map operations load entire payloads into memory. An attacker-controlled large payload can exhaust memory or CPU.

**Do:** Cap input size before non-streaming operations.

**Don't:** Run groupBy or nested map over unbounded input arrays.


## Example
**Vulnerable**

```nolang
payload.largeArray groupBy $.category
```

**Secure**

```nolang
payload.largeArray[0 to 9999] groupBy $.category
```

## Avoid Unbounded Nested Loops

Nested map and flatMap operations over the same array produce Cartesian-style work. With attacker-controlled input size, a quadratic transformation can exhaust CPU before the script returns.

**Do:** Restructure to single-pass mappings where possible. Cap input size when nesting is unavoidable.

**Don't:** Use nested map, flatMap, or deep loops on unbounded input.


## Example
**Vulnerable**

```nolang
payload.items flatMap ((a) -> payload.items map ((b) -> { a: a.id, b: b.id }))
```

**Secure**

```nolang
payload.items map ((i) -> { id: i.id, value: i.value })
```

## Bound Recursion Depth

Recursive DataWeave functions have no automatic depth limit. Attacker-controlled recursion depth can overflow the stack or exhaust CPU.

**Do:** Tie every recursive stop condition to input size. Cap depth explicitly.

**Don't:** Call recursive functions without an explicit depth bound.


## Example
**Vulnerable**

```nolang
fun recurse(n) = recurse(n - 1)
---
recurse(payload.depth as Number)
```

**Secure**

```nolang
fun recurse(n) = if (n <= 0 or n > 64) 0 else recurse(n - 1)
---
recurse(payload.depth as Number)
```

