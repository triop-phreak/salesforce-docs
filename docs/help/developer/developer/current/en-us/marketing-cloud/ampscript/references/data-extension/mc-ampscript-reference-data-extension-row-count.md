---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be357a749d5585187957094e30265ab89bc7fd2f71daacc846373d880a5fa495
title: RowCount()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/ampscript/references/data-extension/mc-ampscript-reference-data-extension-row-count.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud-ampscript/references/mc-ampscript-data-extension/mc-ampscript-reference-data-extension-row-count.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf1fda952a4d069476e77abff10c3f156071280b9c869164d11bf13f6f4578ce
products:
  - Marketing Cloud Engagement
---
# RowCount()

Returns the number of rows in a rowset, array, or object.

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
RowCount(rowset)
```

The `RowCount()` function has one parameter:

- `rowset` (string): Required. The rowset or array to find the number of rows for.

## Usage

To use the function, pass it a rowset.

```
%%=RowCount(LookupRows('PostalCode','City','Indianapolis'))=%%
```

This example returns the number of rows in the `PostalCode` data extension where the `City` column contains the value "Indianapolis."
