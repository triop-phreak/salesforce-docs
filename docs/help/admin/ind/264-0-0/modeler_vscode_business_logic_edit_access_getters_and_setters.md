---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 607ad42699260ac290da4a68ea4276da4c25c1300f279c8bfcf9c6135354c170
title: Getter and Setter Functions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_business_logic_edit_access_getters_and_setters.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_business_logic_edit_access_getters_and_setters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5b6b95591d5aa59547f2c65bd741a58a50101305624e97c7dd7ef14206333ac
description: Define and control access to simple properties, nested objects, and listed objects by using getter and setter functions.
products:
  - Consumer Goods
release: "264"
---
# Getter and Setter Functions

Define and control access to simple properties, nested objects, and listed objects by using getter and setter functions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Performance, Unlimited, and Enterprise Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

To use the function, prefix the name of the property, nested object, or listed object with get or set.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note Always capitalize the first letter of the name of the property, nested object, or listed object.

## Sample Code

In the Logic action of this process, the setOrderMetaPKey setter function writes the input value, orderMetaPKey, to OrderMetaPKey. OrderMetaPKey is a simple property of the ValidationBo business object.

```
<Action name="SetOrderMetaPKey" actionType="LOGIC" call="ProcessContext::ValidationBo.setOrderMetaPKey">
        <Parameters>
          <Input name="orderMetaPKey" type="Literal" value="ProcessContext::OrderMetaLookupPKey" />
        </Parameters>
        <TransitionTo action="LoadOrderMetaLookup" />
      </Action>
```