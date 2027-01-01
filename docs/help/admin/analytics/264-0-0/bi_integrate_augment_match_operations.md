---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc1e476489c83f84421a7c368d5c37fae58dd5a43c0af0907ac9a364907ed467
title: Special Cases for Matching Records with the augment Transformation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_augment_match_operations.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_augment_match_operations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a74612beb11ab1153c9f5ed2ccd8277608996f6b874f3be20994c0f51ac34bbe
description: For each record in the left dataset, the augment transformation performs a lookup to find a matching record in the right dataset. However, it’s critical that you understand how the augment transformation handles special cases when matching records.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Special Cases for Matching Records with the augment Transformation

For each record in the left dataset, the augment transformation performs a lookup to find a matching record in the right dataset. However, it’s critical that you understand how the augment transformation handles special cases when matching records.

Let’s look at some examples that illustrate some special cases.

## Handling Null Keys

When a record in the left dataset contains a null key, CRM Analytics doesn’t perform a lookup to match the record. Instead, CRM Analytics appends the right columns and inserts null for dimensions, including dates, and '0' for measures.

Let’s look at an example. You apply the augment transformation on the following datasets, set the relationship to "Price,", and match the records based on the Id and ProdId fields.

![There are two input datasets, where the left dataset Product has a record with a null for the Id key column.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_augment_datasets_null_key.png)

CRM Analytics doesn’t match the last record because the product ID is null. Instead, CRM Analytics inserts a null for the Price.Pricebook dimension and '0' for the Price.UnitPrice measure. Here’s the resulting dataset after the augment.

![The resulting dataset contains a null value for Price.Pricebook and 0 for Price.UnitPrice in the third record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_augment_result_dataset_null_key.png)

## Handling Empty Keys

CRM Analytics matches empty-value left keys and empty-value right keys.

Let’s look at an example. You apply the augment transformation on the following datasets, set the relationship to "Price,", and match the records based on the Id and ProdId fields.

![There are two input datasets, where the left dataset Product has a record with an empty value for the Id key column.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_augment_datasets_empty_key.png)

CRM Analytics matches the last record in the Product dataset with the third record in the Price dataset because they both have empty values (""). Here’s the resulting dataset after the augment.

![The resulting dataset contains values for Price.Pricebook and Price.UnitPrice fields in the third record based on matching the empty-value product ID records.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_augment_result_dataset_empty_key.png)

## Handling Non-Unique Keys

Although it’s recommended, the left key doesn’t have to be unique. If multiple records have the same left key, CRM Analytics creates the same values for the appended columns.

Let’s look at an example. You apply the augment transformation on the following datasets, set the relationship to "Price,", and match the records based on the Id and ProdId fields.

![There are two input datasets, where the left dataset Product has two records with the same value for the Id key column.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_augment_datasets_non_unique_key.png)

CRM Analytics matches the records in the Product dataset with records in the Price dataset. Here’s the resulting dataset after the augment.

![The resulting dataset contains a match for both records where the Id key equals "Prod2."](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_augment_result_dataset_non_unique_key.png)

## Handling No Match

If the left key doesn't have a match in the right data stream, CRM Analytics appends the right columns, inserting nulls for dimensions, including dates, and sets measures based on whether null measure handling is enabled. If null measure handling is enabled, the augment transformation sets the measures to null. Otherwise, it sets the measures to '0'.

Let’s look at an example where null measure handling isn’t enabled. You apply the augment transformation on the following datasets, set the relationship to "Price,", and match the records based on the Id and ProdId fields.

![There are two input datasets, where the ID key in the left dataset doesn't match any keys in the right dataset.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_augment_datasets_no_matching_keys.png)

Because no keys match, CRM Analytics doesn’t match any records in the Product dataset with records in the Price dataset. Here’s the resulting dataset after the augment.

![The resulting dataset contains a match for both records where the Id key equals "Prod2."](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_augment_result_dataset_no_matching_keys.png)

If null measure handling was enabled, Price.UnitPrice is _null_, instead of 0.

## Handling Multiple Matches

If the left dataset has a one-to-many relationship with the right dataset, CRM Analytics can find multiple matches for a left record. What CRM Analytics does with multiple matches depends on the specified augment operation. You can specify one of these operations to handle the multiple-match case.

- `LookupSingleValue`
    
    The augment transformation returns results from a single row. CRM Analytics randomly selects one row from the list of matched rows.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note Each time you run the dataflow, CRM Analytics can return different results depending on the returned row.
    
    For example, you apply the augment transformation on these datasets, set the relationship to "Price," set the operation to `LookupSingleValue`, and match the records based on the Id and ProdId fields.
    
    ![There are two input datasets, where the right dataset (Price) has two records with the same product ID.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_augment_datasets.png)
    
    Although there are multiple rows for Prod3 in the Price dataset, CRM Analytics randomly chooses one matching row and returns values based on that row. Here’s the resulting dataset after the augment if CRM Analytics chooses the first Prod3 row.
    
    ![The resulting dataset contains one record with results from one right dataset record only.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_augment_result_dataset_single_match.png)
- `LookupMultiValue`
    
    CRM Analytics returns results from all matched rows.
    
    For example, you apply the augment transformation on these datasets, set the relationship to "Price," set the operation to `LookupMultiValue`, and match the records based on the Id and ProdId fields.
    
    ![There are two input datasets, where the right dataset (Price) has two records with the same product ID.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_augment_datasets.png)
    
    Because the lookup returns multiple rows for Prod3, the dimension Price.Pricebook field in the resulting dataset becomes a multivalue field, showing all dimension values. The measure field Price.UnitPrice contains 1500, which is the sum of 800 and 700. Here’s the resulting dataset after the augment.
    
    ![The resulting dataset contains one record with multiple dimension values and a sum of the annual revenue measure values.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_augment_result_dataset.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note If you are augmenting date fields from the right dataset, the `LookupMultiValue` operation can lead to fields containing multiple date values, which can give unexpected results. We recommend that you use the `LookupSingleValue` operation when augmenting date fields, or augment the date fields in a separate LookupSingleValue augment node.

#### See Also

- [augment Transformation](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_augment_transformation.htm&release=264.0.0&type=5 "The augment transformation adds columns to a dataset from another related dataset. The resulting, augmented dataset enables queries across both related input dataset. For example, you can augment the Account dataset with the User dataset to enable a query to return account records and the full names of the account owners.")