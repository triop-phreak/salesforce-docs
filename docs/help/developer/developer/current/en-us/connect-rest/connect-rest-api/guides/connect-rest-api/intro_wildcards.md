---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c53bd0807ac0d38aa97414f48b82c9e6e61d7690d2e4ad83b43a8a2f3d0abfdc
title: Wildcards
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/intro_wildcards.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/intro_wildcards.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25efcfa96e52bef7c4b7517fd0ba10a443d39068628c20e26dd71ada93052f56
products:
  - Salesforce Platform
---
# Wildcards

Use wildcard characters to match text patterns in Connect REST API searches.

A common use for wildcards is searching a feed. Pass a search string and wildcards in the `q` parameter. This example is a Connect REST API request.

```
/chatter/feed-elements?q=chat*
```

Use these wildcard patterns in your searches.

| Wildcard Pattern | Description                                                                                                               |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `*`              | Asterisks match zero or more characters at the middle or end of your search term.                                         |
| `john*`          | Finds items that start with `john`, such as `john`, `johnson`, or `johnny`.                                               |
| `mi* meyers`     | Finds items with `mike meyers` or `michael meyers`.                                                                       |
| `\*`             | To search for a literal asterisk in a word or phrase, escape the asterisk (precede it with the `\` character).            |
| `?`              | Question marks match only one character in the middle or end of your search term. You can’t use a `?` in a lookup search. |
| `jo?n`           | Finds items with the term `john` or `joan` but not `jon` or `johan`.                                                      |

Consider these notes for using wildcards.

- The more focused your wildcard search, the faster the search results are returned, and the more likely the results reflect your intention. For example, to search for all occurrences of the word `prospect` (or `prospects`, the plural form), it’s more efficient to specify `prospect*` in the search string than to specify a less restrictive wildcard search (such as `prosp*`) that could return extraneous matches (such as `prosperity`).
- Customize your searches to find all variations of a word. For example, to find `property` and `properties`, specify `propert*`.
- Punctuation is indexed. To find `*` or `?` inside a phrase, you must enclose your search string in quotation marks and you must escape the special character. For example, `"where are you\?"` finds the phrase `where are you?`. The escape character (`\`) is required for this search to work correctly.
