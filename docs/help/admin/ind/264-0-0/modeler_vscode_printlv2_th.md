---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c441ab57b147a7dffdc8241ac9434b0af8d3f9c114a5be8d3ec5dd8ec7ab14d0
title: Table Header
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_printlv2_th.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_printlv2_th.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4a37706b721b7ae73218a104ee1cd4bc9e2a57c99cc1e81fdd753e88334ad07
description: Define a header cell in the table.
products:
  - Consumer Goods
release: "264"
---
# Table Header

Define a header cell in the table.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The attributes supported by the `th` element are:

   
| Attribute | Description | Values / Pattern | Required |
| --- | --- | --- | --- |
| colSpan | Defines the number of columns a cell should span. | String | No |
| rowSpan | Defines the number of rows a cell should span. | String | No |
| bold | Displays a text in **bold** formatting. | Boolean | No |
| italics | Displays a text in _italic_ formatting. | Boolean | No |
| alignment | Aligns the intended text to the left, or to the right, or to the center. | String | No |
| width | Defines the width of a table cell. If the width is specified for several tr and td nodes within the tbody element, the width of the first tr node is considered and the width of the remaining nodes is ignored. | auto or a positive integer | No |

The `th` element can contain these child elements:

- text
- img
- pageNumber

## Sample Code

```
<th width="75">{{Labels::PrdNumberId; defaultLabel=No.}}</th>
<th width="*">{{Labels::TextId; defaultLabel=Product}}</th>
<th width="25" alignment="center">{{Labels::UnitId; defaultLabel=Unit}}</th>
```