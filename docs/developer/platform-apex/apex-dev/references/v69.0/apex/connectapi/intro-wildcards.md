---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 286ef1923ec84947c9341e5e417ac4c51ae102f261e51b7b2c9b33a102c1e547
title: Wildcards
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/connectapi/intro-wildcards.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/intro-wildcards.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9568e9b56b56cd7f1ae45092e30ebca2e4f609e3f163c11d8d3d17937ed2fc93
products:
  - Salesforce Platform
---

# Wildcards

Use wildcard characters to match text patterns in Connect REST API and Connect in Apex searches.

A common use for wildcards is searching a feed. Pass a search string and wildcards in the `q` parameter. This example is a Connect REST API request:



```nolang
/chatter/feed-elements?q=chat*
```

This example is a Connect in Apex method call:



```apex
ConnectApi.ChatterFeeds.searchFeedElements(null, 'chat*');
```

You can specify the following wildcard characters to match text patterns in your search:

| Wildcard | Description                                                                                                                                                                                                                                                                                                                                                                                                            |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| \*       | Asterisks match zero or more characters at the middle or end of your search term. For example, a search for *john*\* finds items that start with *john*, such as, *john*, *johnson*, or *johnny*. A search for *mi\* meyers* finds items with *mike meyers* or *michael meyers\*.<br/> If you are searching for a literal asterisk in a word or phrase, then escape the asterisk (precede it with the `\` character). |
| ?        | Question marks match only one character in the middle or end of your search term. For example, a search for _jo?n_ finds items with the term _john_ or _joan_ but not _jon_ or _johan_. You can't use a ? in a lookup search.                                                                                                                                                                                          |

When using wildcards, consider the following notes:

- The more focused your wildcard search, the faster the search results are returned, and the more likely the results will reflect your intention. For example, to search for all occurrences of the word `prospect` (or `prospects`, the plural form), it is more efficient to specify `prospect*` in the search string than to specify a less restrictive wildcard search (such as `prosp*`) that could return extraneous matches (such as `prosperity`).
- Tailor your searches to find all variations of a word. For example, to find `property` and `properties`, you would specify `propert*`.
- Punctuation is indexed. To find `*` or `?` inside a phrase, you must enclose your search string in quotation marks and you must escape the special character. For example, `"where are you\?"` finds the phrase `where are you?`. The escape character (`\`) is required in order for this search to work correctly.
