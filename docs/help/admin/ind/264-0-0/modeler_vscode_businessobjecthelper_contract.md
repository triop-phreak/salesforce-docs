---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11b9ce1ace560f715f301272d12915a67874a1212d4108710b2fc753109a38de
title: BusinessObjectHelper Contract
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_businessobjecthelper_contract.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_businessobjecthelper_contract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e61e4597d94fd9cf4fe5fe61d38fcbfbb3941eacd8ae799df35f3817ebae1c6d
description: Use the BoHelper contract in special functions that aren’t bound to an object and don’t require a dedicated data source. For example, to calculate the business between two cities.
products:
  - Consumer Goods
release: "264"
---
# BusinessObjectHelper Contract

Use the BoHelper contract in special functions that aren’t bound to an object and don’t require a dedicated data source. For example, to calculate the business between two cities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

The BusinessObjectHelper (BoHelper) contract is similar to a business object contract but without a data source. You can use BoHelper to host utils functions that are used in different files and that don't require the implementation of the same function in each single business object. The `name` attribute in the BusinessObjectHelper root specifies the unique class name. Like in the case of a Business Object contract, the sub nodes in the BusinessObjectHelper contract are simple properties and JavaScript methods. The BoHelper contract doesn’t support the NestedObjects, nested ListObjects, and ObjectLookups sub nodes. This contract supports a single standard CreateAsync method.

## Sample code

```
<BusinessObjectHelper name="BoHelperSimplePricingCalculator" schemaVersion="1.1">
  <SimpleProperties>
    <SimpleProperty name="pKey" type="DomPKey" />
  </SimpleProperties>
  <Methods>
    <Method name="beforeCreateAsync" />
    <Method name="afterCreateAsync" />
    <Method name="createAsync" />
    <Method name="calculateItemValue" />
    <Method name="calculateHeaderValue" />
  </Methods>
</BusinessObjectHelper>
```