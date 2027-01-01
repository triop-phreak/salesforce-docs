---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 860fc3e7384e442d235273adcc962b3e67f533fd2ddca810d2532148ff4d45fa
title: AdvancedSearch Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_advancedsearch_control.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_advancedsearch_control.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e986997e0f283fa2b48d33a6f075a5449f73ebcaa199a4b2a5a35b64ef1fcbff
description: The AdvancedSearch control element supports the advanced search within a tabbed view. AdvancedSearch control enhances map-based planning by providing better visualization of customers from your device location in a map view. The AdvancedSearch control element is supported in the SingleElementArea area pattern within the TabbedViewAreaSection section pattern.
products:
  - Consumer Goods
release: "264"
---
# AdvancedSearch Control

The AdvancedSearch control element supports the advanced search within a tabbed view. AdvancedSearch control enhances map-based planning by providing better visualization of customers from your device location in a map view. The AdvancedSearch control element is supported in the SingleElementArea area pattern within the TabbedViewAreaSection section pattern.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

The table lists the AdvancedSearch control attributes.

   
| Attribute | Description | Data Type | Required |
| --- | --- | --- | --- |
| name | Identification of this control. | String | yes |
| dataSource | Defines the data linked to the control. | Any data resource | yes |

The AdvancedSearch control contains the Events sub-element. The Events sub-element consists of binding elements that can be used in the AdvancedSearch control.

  
| Event Name | Fired when | Required |
| --- | --- | --- |
| AdvancedSearchStartEvent | A user clicks the Apply button in the AdvancedSearchControl and before the search is triggered. | no |
| AdvancedSearchEndEvent | completing the advanced search. | no |

Sample XML Code.

```
<AdvancedSearchControl name="AdvSearchControl" dataSource="ProcessContext::parksList.items[]">
  <Events>
    <AdvancedSearchStartEvent event="advancedSearchStarted"/> <!-- no params available -->
    <AdvancedSearchEndEvent event="advancedSearchEnded"/> <!-- no params available -->
  </Events>
</AdvancedSearchControl>
```