---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c62a28e84ed92cf641d4060615d78589c69d22e52349cfb06dfceefb91db848
title: Ingest Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_apps_email_d360_ingest.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_apps_email_d360_ingest.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64706bf89fbd369d40c00ace0cc801b5b6a447f7eac5bfe48e866cc8e5f27785
description: Data 360 connects to and continuously ingests data from many sources, such as Salesforce apps, mobile apps, websites, and external data stores. As you centralize information into this actionable source of truth, you can break organizational siloes and build a comprehensive customer profile for cross-channel activation.
products:
  - Marketing
release: "264"
---
# Ingest Data

Data 360 connects to and continuously ingests data from many sources, such as Salesforce apps, mobile apps, websites, and external data stores. As you centralize information into this actionable source of truth, you can break organizational siloes and build a comprehensive customer profile for cross-channel activation.

## How Ingestion Works

Before Data 360 can ingest data, it needs a connection to your data source. Some apps and solutions provide a data kit, which contains a connector along with the fields and relationships for a certain use case. For other solutions, an admin configures a data stream manually.

After data leaves the source, it's stored in a Data Lake Object (DLO) as raw data. Then, an admin or analyst works to connect and model the data so that it's accessible and useable by marketers.

See [Identity Resolution Terminology](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_terms.htm&language=en_US&type=5) and [Identity Resolution Reconciliation Rules](https://help.salesforce.com/s/articleView?id=data.c360_a_reconciliation_rules.htm&type=5&language=en_US).

## Planning for Data Ingestion

Data 360 is a consumption-based platform, and ingestion is a credit-heavy task. Falling into the trap of "just pull it all in and clean it up later" is guaranteed to inflate your operational costs. Make sure that you understand billing and consumption costs before you begin.

- [Data Services Billable Usage Types for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5&language=en_US)
- [Reduce Credit Consumption in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_reduce_credit_consumption.htm&type=5&language=en_US)
- [Billing Considerations for Data Ingestion](https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_ingestion.htm&type=5&language=en_US)

## Best Practices for Ingestion

These best practices focus on filtering and limiting the data that you ingest, which can help optimize your credit usage.

- Don't ingest raw, unstructured data without a clear mapping strategy. Adding massive text blobs or system logs consumes credits while it creates unnecessary and unusable noise in the system.
- Before you ingest anything, filter and clean up the data in your upstream systems, such as Amazon S3, before it reaches Data 360.
- Filter your data sources as you set up your [Data Streams](https://help.salesforce.com/s/articleView?id=data.c360_a_data_streams.htm&language=en_US&type=5) and [Data Sources](https://help.salesforce.com/s/articleView?id=data.c360_a_connectors.htm&language=en_US&type=5).
- Don't import a complete database with hundreds of columns. Instead, identify and ingest only the specific fields that power your unified profiles and marketing plans.

Plan ahead, and stick to the framework that you create. Decisions that you make at the outset can be difficult to change later.

- Lock down data categories early. Classify each data stream as Profile, Engagement, or Other before ingestion. The category dictates how the data is across Data 360 and can't be changed later without ingesting again. See [Manage Data Categories](https://help.salesforce.com/s/articleView?id=release-notes.rn_data_categories_management_LWR.htm&language=en_US).
- Standardize naming conventions before you start. Clean up field names in the source platform so that the labels meet Data 360 formatting requirements. See [Source, Object Name, and Object API Name](https://help.salesforce.com/s/articleView?id=data.c360_a_source_object_name_and_object_api_name.htm&language=en_US&type=5).
- Solidify your [Primary Key](https://help.salesforce.com/s/articleView?id=data.c360_a_primary_key.htm&language=en_US&type=5) plan early. To prevent row overwrites, every data source needs a unique identifier. If your source lacks a single unique key, use a Data 360 formula field to concatenate multiple fields into a unique primary key. See [Composite Key](https://help.salesforce.com/s/articleView?id=data.c360_a_composite_key.htm&language=en_US&type=5) and [Understanding Event Time and Record Modified Fields](https://help.salesforce.com/s/articleView?id=005227575&language=en_US&type=1).

## Examples

These examples illustrate how different marketing goals can define your priority data sources and field selections.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_apps_central-264-0-0-production-enus/c15e62d2-bda5-4247-9e2b-8b13a2190c58/images/icon_example.png)

Example

B2B

Monitor campaign performance: Ingest subscriber attributes, email click-through rates, and SMS delivery statuses.

Track buyer intent: Try ingesting web form completions, landing page visits, lead scores, and webinar attendance records.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_apps_central-264-0-0-production-enus/c15e62d2-bda5-4247-9e2b-8b13a2190c58/images/icon_example.png)

Example

B2C

Personalized, local content: Ingest mobile app geolocations, loyalty program tier statuses, and point-of-sale receipt totals.

Timely, behavior-based campaigns: Ingest website clickstreams, abandoned cart logs, Social media sentiment tags, and streaming media viewing history.