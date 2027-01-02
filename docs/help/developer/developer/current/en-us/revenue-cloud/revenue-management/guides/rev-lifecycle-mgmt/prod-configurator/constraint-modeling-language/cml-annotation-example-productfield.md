---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1cb112f809362b5984f7e058eed2183b704f9e3caa511e1bca797e9249e5b23
title: productField Annotation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-annotation-example-productfield.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-annotation-example-productfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 90a3eb92aa01d9952c97e25b503234babc09a2a05403442772a78524efec6766
products:
  - Revenue Cloud
---

# productField Annotation

productField is a CML annotation that defines the Product2 field on a variable. productField loads the value from Product Catalog Management (PCM) during constraint model activation.

|Annotation|`productfield`|
|----------|--------------|
|Applicable to|Variable|
|Value Type/Values|Literal (case sensitive)|
|Description|Used to load the value from the corresponding Product2 field defined in Product Catalog Management(PCM). Defined under either a type or supertype. If defined under a supertype, the types, which inherit from the supertype, load the Product2 field value for the corresponding product. Supports a maximum of 50 Product2 fields. Loads product field values for a maximum of 20,000 products. Read-only. Doesn't support a null value.|

## Example 1

In this example, `RatedPowerOutput__c` is a custom field defined on the Product2 object. The constraint rules engine loads the value of `RatedPowerOutput__c` for the GeneratorSet product during constraint model activation.


```nolang
type GeneratorSet {
    @(productField = "RatedPowerOutput__c")
    int ratedPowerOutput;
}
```

## Example 2

In this example, the product field variable `productName` is defined under a supertype `EquipmentItem`. Any type that inherits the supertype loads the value of `Name` for the corresponding product during constraint model activation.


```nolang
type EquipmentItem {
    @(productField = "Name")
    string productName;
}

type GeneratorSet : EquipmentItem;
type GeneralModel : EquipmentItem;
```

## Example 3

In this example, the product field variable `productCode` is defined under the parent type `GeneratorSet`. `GeneralModel` is a child of `GeneratorSet`, and it can access the `productCode` variable from its parent by using the `parent()` function.


```nolang
type GeneratorSet {
    @(productField = "ProductCode")
    string productCode;

    relation generalModels : GeneralModel[1..999999];
}

type GeneralModel {
    string parentProductCode = parent(productCode);
}
```

