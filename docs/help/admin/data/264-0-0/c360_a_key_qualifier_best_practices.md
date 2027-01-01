---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8769a1b4ad11ad4abc92b75c0eab559af8eb7d23fd7b1637a137f126b2b972e6
title: Best Practices for Fully Qualified Keys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_key_qualifier_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_key_qualifier_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86fdf47a3801b2425fb1dea0c50e5de6221fff8caf03775e384eb0b5f8314a39
description: Use fully qualified keys (FQKs) to help Data 360 accurately interpret data ingested from different data sources.
products:
  - Data 360
release: "264"
---
# Best Practices for Fully Qualified Keys

Use fully qualified keys (FQKs) to help Data 360 accurately interpret data ingested from different data sources.

When using FQKs, follow these best practices.

- Configure key qualifier fields:
    - Configure key qualifier fields for all Data Lake Object (DLO) fields containing a key value (primary or foreign).
    - For fields from multiple DLOs mapping to the same Data Model Object (DMO) field, all DLO fields should have key qualifier fields.
- Use null-safe joins:
    - In Data Cloud Query SQL, use [`COALESCE()`](http://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/conditional.html) on key qualifier fields in all table joins to handle null values and prevent data loss.
    - In Tableau, use `IFNULL()` on key qualifier fields in table joins and for adhoc table joins.
- When you enable FQKs in an existing org, update your existing calculated insights to add key qualifier fields to table joins and dimensions.
- When you create a calculated insight, use key qualifier fields in table joins and dimensions to ensure data accuracy. With key qualifier fields, Data 360 interprets your insight correctly when it’s combined with other DMOs in segments and activations.

In this example, the primary key fields from the contact and SFMC subscriber DLOs are mapped to the same DMO field, Individual.Id. So both DLO fields must have a key qualifier field configured.

![Image showing 2 DLO fields with key values mapped to Individual Id field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_fqk-dlo-dmo.png)