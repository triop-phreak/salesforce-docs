---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70f0caaa3fd5ff7f1fd382822f60e89bfdcf8ef8c90b5b72c6890c9bdd126ae5
title: Business Object Helper Contract
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_framework_api_bo_helper.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_framework_api_bo_helper.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78c810df6eecf028bc3b17f4915ca0c2a2db9aec576e57c2ee6ab0a467404eaa
description: The BusinessObjectHelper (BoHelper) contract is similar to a standard BO contract but doesn’t need a data source.
products:
  - Consumer Goods
release: "264"
---
# Business Object Helper Contract

The BusinessObjectHelper (BoHelper) contract is similar to a standard BO contract but doesn’t need a data source.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

BoHelper object is declared in the Process contract as a ProcessContext variable and is automatically instantiated when the Process Contract is instantiated. It can be used in multiple Process contracts and supports a single method, createAsync. It also supports the arbitrary business logic methods and customization of these methods. It doesn’t support the SAVE, LOAD, and VALIDATE functions. The BoHelper object doesn’t support the following objects:

- Nested objects
- Nested list objects
- Object lookups

You can create a BoHelper object by using the context menu of the BusinessObjectHelpers folder. The following naming convention must be used while creating a BoHelper object:

```
"BoHelper" + [user input]
```

For example,

```
BoHelperStoreCockpit
```

The new BoHelper object is in the same folder as the standard business object.