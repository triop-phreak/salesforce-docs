---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8deaeb2f3a73f707a38c702cf1f9fad06e14032ce4654622037696860226118
title: UIContainer Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_uicontainer_control.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_uicontainer_control.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfbb3cd5926efdfa95991815d8d9f73e1669529ff67baa6f5bb85f49fa4d7fa3
description: UIContainer Control element acts as a placeholder element that you can use in the SingleElementArea and GroupedElementsArea.
products:
  - Consumer Goods
release: "264"
---
# UIContainer Control

UIContainer Control element acts as a placeholder element that you can use in the SingleElementArea and GroupedElementsArea.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

The table lists the UIContainer Control attributes.

   
| Attribute | Description | Value or Pattern | Required? |
| --- | --- | --- | --- |
| name | Identification of UIContainer element. | string | Yes |

Sample XML code

```
<Area areaName="UIContainer01GroupedElementArea" areaPattern="GroupedElementsArea">
    <UIContainerControl name="UIContainerControl01" />
    <UIContainerControl name="UIContainerControl02" />
</Area>
```