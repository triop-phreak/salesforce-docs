---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f00afab0c36c47b5523b78fc4b1fc3820732437d0aa7dbda7e49cd7a0a7d77e7
title: Textual Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_printlv2_text.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_printlv2_text.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2bc3bcb9c12a48f219d53e07ddce7f5e7724daf6ad64a986e8b9de431387e3fd
description: Define labels, data, or any sequence of terms that belong to a document. This element does not contain any attribute or child element. It supports the macros feature.
products:
  - Consumer Goods
release: "264"
---
# Textual Data

Define labels, data, or any sequence of terms that belong to a document. This element does not contain any attribute or child element. It supports the macros feature.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The `text` elements are supported within these elements:

- <p>
- <h1> and <h2>
- <td>
- <th>

## Sample Code

Here's a simple `text` element:

```
<h1>Order confirmation</h1>
<h2>Reference App</h2>
```

This sample code describes the `text` element with macros:

```
<!--Macros-->
        <tr>
          <td alignment="right">{{Labels::AddressId; defaultLabel=Address:}}</td>
          <td>{{Declarations::salesOrg.houseNumber}} {{Declarations::salesOrg.street}}     
{{Declarations::salesOrg.zipCode}} {{Declarations::salesOrg.city}}</td>
          <td />
        </tr>
```