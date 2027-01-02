---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 37d20563b7f3cdfb19dc087bc356860656cdb76bfdce92cd118f048584e76ce2
title: Pattern Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-system/pattern/apex-classes-pattern-and-matcher-pattern-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-classes-pattern-and-matcher-pattern-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab3c0fe56a11bebe60ae910d7aee6db1d591ea2ca1a8fe240083638444f8e3e3
products:
  - Salesforce Platform
---

# Pattern Class

Represents a compiled representation of a regular expression.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Pattern Methods

The following are methods for `Pattern`.

-   **[compile(regExp)](#compileregexp)**  


    Compiles the regular expression into a Pattern object.

-   **[matcher(stringtoMatch)](#matcherstringtomatch)**  


    Creates a Matcher object that matches the input string _stringtoMatch_ against this Pattern object.

-   **[matches(regExp, stringtoMatch)](#matchesregexp-stringtomatch)**  


    Compiles the regular expression _regExp_ and tries to match it against the specified string. This method returns `true` if the specified string matches the regular expression, `false` otherwise.

-   **[pattern()](#pattern)**  


    Returns the regular expression from which this Pattern object was compiled.

-   **[quote(yourString)](#quoteyourstring)**  


    Returns a string that can be used to create a pattern that matches the string _yourString_ as if it were a literal pattern.

-   **[split(regExp)](#splitregexp)**  


    Returns a list that contains each substring of the String that matches this pattern.

-   **[split(regExp, limit)](#splitregexp-limit)**  


    Returns a list that contains each substring of the String that is terminated either by the regular expression _regExp_ that matches this pattern, or by the end of the String.


### compile(regExp)

Compiles the regular expression into a Pattern object.

#### Signature

`public static Pattern compile(String regExp)`



#### Parameters

-   **_regExp_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [System.Pattern](#pattern-class)

### matcher(stringtoMatch)

Creates a Matcher object that matches the input string _stringtoMatch_ against this Pattern object.

#### Signature

`public Matcher matcher(String stringtoMatch)`



#### Parameters

-   **_stringtoMatch_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [Matcher](https://developer.salesforce.com/docs/platform/apex-ref/references/matcher/apex-classes-pattern-and-matcher-matcher-methods.md#matcher-class)

### matches(regExp, stringtoMatch)

Compiles the regular expression _regExp_ and tries to match it against the specified string. This method returns `true` if the specified string matches the regular expression, `false` otherwise.

#### Signature

`public static Boolean matches(String regExp, String stringtoMatch)`



#### Parameters

-   **_regExp_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)
-   **_stringtoMatch_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/references/boolean/apex-methods-system-boolean.md#boolean-class)

#### Usage

If a pattern is to be used multiple times, compiling it once and reusing it is more efficient than invoking this method each time.

#### Example

Note that the following code example:


```apex
Pattern.matches(regExp, input);
```

produces the same result as this code example:


```apex
Pattern.compile(regex).
matcher(input).matches();
```

### pattern()

Returns the regular expression from which this Pattern object was compiled.

#### Signature

`public String pattern()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

### quote(yourString)

Returns a string that can be used to create a pattern that matches the string _yourString_ as if it were a literal pattern.

#### Signature

`public static String quote(String yourString)`



#### Parameters

-   **_yourString_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Usage

Metacharacters (such as `$` or `^`) and escape sequences in the input string are treated as literal characters with no special meaning.

### split(regExp)

Returns a list that contains each substring of the String that matches this pattern.

#### Signature

`public String[] split(String regExp)`



#### Parameters

-   **_regExp_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)[]

**note:** In API version 34.0 and earlier, a zero-width _regExp_ value produces an empty list item at the beginning of the method’s output.

#### Usage

The substrings are placed in the list in the order in which they occur in the String. If _regExp_ does not match the pattern, the resulting list has just one element containing the original String.

### split(regExp, limit)

Returns a list that contains each substring of the String that is terminated either by the regular expression _regExp_ that matches this pattern, or by the end of the String.

#### Signature

`public String[] split(String regExp, Integer limit)`



#### Parameters

-   **_regExp_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)
-   **_limit_**: Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/references/integer/apex-methods-system-integer.md#integer-class) (Optional) Controls the number of times the pattern is applied and therefore affects the length of the list.

    -   If _limit_ is greater than zero:

        -   The pattern is applied a maximum of (_limit_ – 1) times.
        -   The list’s length is no greater than _limit_.
        -   The list’s last entry contains all input beyond the last matched delimiter.
    -   If _limit_ is non-positive, the pattern is applied as many times as possible, and the list can have any length.
    -   If _limit_ is zero, the pattern is applied as many times as possible, the list can have any length, and trailing empty strings are discarded.

#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class)[]

**note:** In API version 34.0 and earlier, a zero-width _regExp_ value produces an empty list item at the beginning of the method’s output.

