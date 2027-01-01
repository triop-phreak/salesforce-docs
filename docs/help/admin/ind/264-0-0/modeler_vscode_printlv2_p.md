---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99d3391258aed765d661fb40bc5bfdd0662904eafebb325ac25a3544624ee223
title: Paragraph
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_printlv2_p.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_printlv2_p.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65eb03573ddb8cb6f512c2186b5a152ee36f18bfcc2e5aa6701ec2ee5ec531e5
description: The p element creates a paragraph in the document.
products:
  - Consumer Goods
release: "264"
---
# Paragraph

The `p` element creates a paragraph in the document.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The <p> element supports these attributes:

   
| Attribute | Description | Values / Pattern | Required |
| --- | --- | --- | --- |
| bold | Displays the selected text in **bold** face. | Boolean | No |
| italics | Displays the selected text in _italic_ face. | Boolean | No |
| alignment | Aligns the selected text to the left, or to the right, or to the center. | String | No |

The `p` element can contain a child element, `text`. The `p` tag does not support the `img` element.

## Sample Code

```
<p bold="true">{{Labels::ReturnedItemsLabelId; defaultLabel=Returns}}</p>
```