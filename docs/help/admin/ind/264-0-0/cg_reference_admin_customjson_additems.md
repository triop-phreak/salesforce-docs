---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94054d8df6ceedfbfce755e5e33ca677db900c6de418cea7e46a61d1ad4895c3
title: Custom JSON for Add Items (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_admin_customjson_additems.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_customjson_additems.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94d832e3fcd85866a607227960dc08032f9fc6cd878058262d4f38f03d25b90d
description: Custom JSON for Add Items controls the name and display behavior of the various product fields on the Add Items page.
products:
  - Consumer Goods
release: "264"
---
# Custom JSON for Add Items (Enhanced Model)

Custom JSON for Add Items controls the name and display behavior of the various product fields on the Add Items page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

    
| Attribute | Data Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| addProducts | List | Yes |   | Key attribute. |
| fieldApiName | String | Yes |   | API name of the field. |
| fieldLabel | String |   | Field label | Custom field label. |
| isColumn | Boolean |   | FALSE | Defines if the field is shown as a column in the grid. |
| isFilter | Boolean |   | FALSE | Defines if the values in the field can be filtered. |
| isPickList | String |   | FALSE | Defines if the field is shown as a multi-select picklist on the page. |
| objectApiName | String | Yes |   | API Name of the object. |
| order | String |   |   | Defines the display position of the field in the grid. |
| sortable | Boolean |   | FALSE | Defines if the field is sortable in the grid. |