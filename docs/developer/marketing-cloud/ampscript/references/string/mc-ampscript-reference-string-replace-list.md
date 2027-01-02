---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b612529fe867ad2c7bad5801c63af271a2711f391edd28b4db4651d15fdfaca4
title: ReplaceList()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/references/string/mc-ampscript-reference-string-replace-list.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-string/mc-ampscript-reference-string-replace-list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b2c9153cec1336c63b099e8f371b9f545736f582627c38d57886918b5343c31
products:
  - Marketing Cloud Engagement
---
# ReplaceList()

Replaces one or more substrings with another string.

## Availability

<table>
  <tr>
    <td>Marketing Cloud Engagement</td>
    <td>✅ Yes</td>
  </tr>
  <tr>
    <td>Marketing Cloud Next</td>
    <td>✅ Yes</td>
  </tr>
</table>

This function became available in Marketing Cloud Next in Summer ’26.

## Syntax

```
ReplaceList(sourceString, replacementString,
            searchString1, [searchString2], ...)
```

The `ReplaceList()` function has three parameters:

- `sourceString` (string): Required. The string to search.
- `replacementString` (string): Required. The replacement string.
- `searchString1` (string): Required. The string to find.

You can search for more than one substring by appending additional parameters. You can add as many search strings as necessary.

## Usage

This example removes delimiting characters (|, ;, and ,) from a string of text. It replaces the delimiters with a string of text that makes the complete list easier to read.

```
%%[
  Var @hobbies, @hobbiesList
  Set @hobbies = "biking|cooking;travel,gardening"
  Set @hobbiesList = ReplaceList(@hobbies,
                                 ", ", /* Replacement string */
                                 "|", ";", ",") /* Delimiters */
]%%
<p>Your favorite hobbies are: %%=v(@hobbiesList)=%%.</p>
```

The function returns a string in which the delimiting characters have been replaced with the replacement string.

```
Your favorite hobbies are: biking, cooking, travel, gardening.
```
