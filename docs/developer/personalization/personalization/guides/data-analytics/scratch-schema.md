---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f3bd11febb410be8299853b2d97e7dc6c016aee5db4fd92d44c568b53fd62fa
title: Scratch Schema
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/data-analytics/scratch-schema.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/scratch-schema.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 19a5a517f1101ef3a9876ff375fb42b7ff4df473415db7c87121b7371b7b96fb
products:
  - Salesforce Personalization
---
# Scratch Schema

The Personalization Data Warehouse supports the use of "scratch" tables for analysis, reporting, or investigation. In addition, scratch tables can be used as a data source by the Personalization ETL system. Using the ETL system and scratch tables, data scientists can load machine learning model scoring outputs from their data science workbench back into the Personalization production database to enrich user profile attributes. Customers can add and drop scratch tables in their data warehouse that follow the scratch schema specifications described in this article.

**note:** The Data Warehouse is available only to customers who have already purchased the Marketing Cloud Personalization - Data Warehouse add-on product.

## ETL Scratch Tables

The Data Warehouse scratch tables temporarily store Data Science workbench model score outputs for loading back into Personalization user profile attributes. Personalization Data Warehouse supports the ingestion of data written to customer's scratch schema. Tables in the scratch schema can be treated as data sources for the Personalization ETL system.

Multi-channel operation is enabled when user identities can be matched with the Personalization identity resolution system. Catalog data best support multi-channel operation when identities for online and offline product and dimension identities match.

## User Tables

Table Name Format: `schema_user_{token}_YYYYMMDD_HHMMSS`

Example: `retail_user_20200101_093000`. Optionally, you can include a descriptive token in the name: `retail_user_email06_20200101_090000`.

**note:** You must supply some form of user id, so at least one of the following optional user or email address fields is required to process a row.

To be able to process updates, include a `created_ts` field, as shown in the following table. This way, the ETL can process rows created since the last run. Instead of updating attributes in a scratch table, use a `DELETE` and an `INSERT` so that the `created_ts` field is reset, or include the `created_ts` in your `UPDATE`.

### Requirements and Schema

| Field Name      | Minimum Requirements                                                                                                                                                                                                                                                                                                                                    | Example Values                                               | Data Type                                                |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ | -------------------------------------------------------- |
| `user_id`       | Optional. Must match the format of the configured default user ID type for this feed. Since a user can have multiple identities, user ids can also be constructed from other identifying information in the record (`email_address`, `attributes`, or other `user_id:` fields). If none of these methods result in a user ID, this record isn’t loaded. | `jdoe`, `john.doe@example.com`, `c2e384084c8ac233`           | VARCHAR(120)                                             |
| `user_id:`      | Optional. Column titles are the token `user_id` followed by a colon followed by the user ID type. Values must match the format of the specified user ID type. Otherwise, processed like `user_id`.                                                                                                                                                      | `"user_id:named": "jdoe"`, `user_id:marketo_id: "29237102"`  | VARCHAR(120)                                             |
| `account_id`    | Optional. If provided, a string value of the account ID to associate with the user. Must be lowercase. This field is only available with Personalization B2B functionality enabled. Contact your customer success representative for details.                                                                                                           | example industries, example.com                              | VARCHAR(120)                                             |
| `display_name`  | Optional. Display name for user.                                                                                                                                                                                                                                                                                                                        | Bob Newhart                                                  | VARCHAR(1023)                                            |
| `email_address` | Optional. Valid email address. If provided, used as a user identity of the type `emailAddress`.                                                                                                                                                                                                                                                         | user@example.com, bob.smith@example.com                      | VARCHAR(1023)                                            |
| `attribute:`    | Optional. The custom attributes for this user. Column titles are the word `attribute` followed by a colon followed by the attribute name. Attributes are singled-valued and always interpreted as strings. Attributes can be used to construct user IDs.                                                                                                | `"attribute:lastname": Gina`, `"attribute:firstname: Torres` | VARCHAR(1023)                                            |
| `created_ts`    | **Required.** Records when the row was created.                                                                                                                                                                                                                                                                                                         |                                                              | TIMESTAMP WITHOUT TIME ZONE NOT NULL DEFAULT `getdate()` |
