---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6728e8b8261de93446df46c28e004c480ee706879c2c9321db86fb75a1d1a579
title: "Table Rows: Load Only the Rows the Model Needs"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-optimize-filter-table-rows.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-optimize-filter-table-rows.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eaf21c5e1dc6d667eabeaec11c06656abddbafeacf778362d44bee3a79a52c37
products:
  - Revenue Cloud
---

# Table Rows: Load Only the Rows the Model Needs

To load only the rows that a model needs from a Salesforce object, add a filter as the third parameter of `SalesforceTable`.

By default, `SalesforceTable` loads every row of its source object. The filter contains the conditions that follow `WHERE` in a SOQL query.

In this example, `BOM_Mapping__c` contains 5,000 rows for every product line, but the model needs only the 400 generator rows.

When possible, avoid this example, which loads all 5,000 rows:



```nolang
constraint(table(productCode, sku,
    SalesforceTable("BOM_Mapping__c", "Model_Code__c,Sku__c")));
```

Follow this example, which loads only the 400 rows that the model needs:



```nolang
constraint(table(productCode, sku,
    SalesforceTable("BOM_Mapping__c", "Model_Code__c,Sku__c",
        "Product_Line__c = 'Generator' AND Active__c = true")));
```

When you write the filter, follow these guidelines:

- Use standard SOQL `WHERE` syntax with fields on the source object. Don't include the `WHERE` keyword, semicolons, or comments.
- Filter on stable fields, such as product line, region, or active status, so the rows that the model needs aren't excluded.
- Make sure every value that the constraint must match is still in the filtered rows.

For more information, see [Filter Imported Salesforce Object Data](https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-table-constraints.md#filter-imported-salesforce-object-data).
