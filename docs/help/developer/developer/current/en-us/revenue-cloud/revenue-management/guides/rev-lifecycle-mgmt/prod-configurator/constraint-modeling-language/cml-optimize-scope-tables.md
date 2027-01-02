---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3edc12afe14ca8b96d3c6df692300a11e278cd12f59b429083d707c058ec8fd8
title: "Table Constraints: Declare Tables on the Types That Use Them"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-optimize-scope-tables.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-optimize-scope-tables.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 178f5cf7b32e08b7558950a45ad7b29007f74926a73b175035c2e99894878d66
products:
  - Revenue Cloud
---

# Table Constraints: Declare Tables on the Types That Use Them

Declare a table constraint on the type that uses it, and query only the columns that the constraint needs.

At activation, the platform validates each table constraint for every leaf type that inherits it. If you declare a large table on a high-level type, the platform validates it once for every product under that type.

When possible, avoid this example, which declares the table on the base type. The table is validated for every bundle and component, and it queries columns that the constraint doesn't use.



```nolang
type LineItem {
    string sku;
    constraint(table(productCode, sku,
        SalesforceTable("BOM_Mapping__c", "Model_Code__c,Sku__c,Region__c,Notes__c")));
}
```

Follow this example, which declares the table on the type that uses it and queries only the columns it needs:



```nolang
type Generator : LineItem {
    string sku;
    constraint(table(productCode, sku,
        SalesforceTable("BOM_Mapping__c", "Model_Code__c,Sku__c")));
}
```

For more information, see [Table Constraints](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-table-constraints.md).
