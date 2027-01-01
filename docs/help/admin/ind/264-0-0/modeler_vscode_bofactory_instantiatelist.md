---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54a88cbe6e5f3a4a8e037826888c09d864e8fb0530cc1567b93c4d01805d67b2
title: instantiateList(objectClass, listData)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_bofactory_instantiatelist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_bofactory_instantiatelist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b88d2f9fbef310bede979945096bf3a41973b390bb1c3c22708e9b8cf64d8dfe
description: Create an ObjectList instance of the given class type and data.
products:
  - Consumer Goods
release: "264"
---
# instantiateList(objectClass, listData)

Create an ObjectList instance of the given class type and data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

## Parameters

- objectClass: String. Class type of the list items.
- listData: JSON

## Returns

ListObject: The created object list instance.