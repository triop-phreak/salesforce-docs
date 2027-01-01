---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91599cc856e0d0851db994373a3ae949ffdf130ffd658d078f9045eef5b02453
title: UIDescription
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_uidescription.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_uidescription.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca0970451b3cc16b1db1ab5c1d93dc1598ea97c59778469cc2b33487b246fc22
description: UIDescription contains all the elements that make up the UI contract and the meta information about the contract. The UIDescription element can contain the Page sub-element.
products:
  - Consumer Goods
release: "264"
---
# UIDescription

UIDescription contains all the elements that make up the UI contract and the meta information about the contract. The UIDescription element can contain the Page sub-element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

UIDescription structure

```
<UIDescription name="name" schemaVersion="0.0.0.5" xmlns="UISchema.xsd"> 
</UIDescription>
```

The table lists the attributes in a UI description element.

   
| Attribute | Description | Data Type | Required? |
| --- | --- | --- | --- |
| name | Application-wide unique identifier for the contract | String | Yes |
| schemaVersion | Defines the version of the XML syntax for UI contracts | String | No |
| xmlns | Defines the file name of the relevant XML schema definition | String | Yes |