---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a7f44205cfed91eadcdce00d40e6ccf5c108f162c13b1a4bb70c3218b2502080
title: Deliver Personlization Use Case Setup Guide
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/retail/latest/sfdc-data-cloud-setup-guide.md
canonical_url: https://docs.mulesoft.com/retail/latest/sfdc-data-cloud-setup-guide
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c0ce1bbcfd15b737f1e71a40c33576efef6eca654e3d5316d90d4da31b81ce60
description: MuleSoft Documentation Site
products:
  - Retail
release: "3.2"
latest: true
---
---
product: Retail
version: 3.2
is-latest-version: true
---

# Deliver Personlization Use Case Setup Guide

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The **Deliver Relevancy with Data 360** use case in MuleSoft Accelerator for Retail requires a
connection to Salesforce Data 360. Complete the core configuration by following the
[Data 360 learning path](https://help.salesforce.com/s/articleView?id=data.c360_a_customer360_lm.htm&type=5).

After completing the setup, apply the use case-specific guidance on this page. For additional use
case information and the downloadable assets, refer to the
[Deliver Relevancy with Data 360](https://www.mulesoft.com/exchange/org.mule.examples/mulesoft-accelerator-for-retail/)
documentation in Anypoint Exchange.

## Data Sources and Connectors

Configure Salesforce CRM and Ingestion API connectors to bring CRM and external system data into
Data 360.

- Use the Salesforce CRM connector to ingest Salesforce CRM data.

- Use the Ingestion API for external systems, including Snowflake and Azure, through the Salesforce
  Data Cloud connector.

## Ingestion API Schema and Objects

The Ingestion API schema includes these objects:

- Loyalty

- Subscription

- WebEngagement

- EmailEngagement

Use the implementation template for the schema and payload examples that map to MuleSoft Accelerator
for Retail APIs.

## Data Streams and Data Mapping

Create the required data streams, and then map source objects to the target data model to make sure
customer profiles and engagement data are segmented and activated.

- Use the Service Cloud starter bundle data streams for CRM ingestion.

- Create additional CRM data streams for Orders and Products.

- Map MuleSoft Web Engagement data to a custom DMO.

## Identity Resolution

Configure the identity ruleset to use fuzzy and normalized matching:

- Fuzzy Name and Normalized Email

- Fuzzy First Name, Exact Last Name, and Normalized Email Address

## Segmentation and Activation

Build audience segments and activate them to downstream channels to make sure personalized
experiences are delivered consistently across touchpoints.

- Build segments on the Unified Individual.

- Create a segment that targets customers with no Web Page Views in the last 365 days and publishes
  every 24 hours.

- Include Cloud File Storage (S3) and Marketing Cloud in the activation targets.

## Calculated Insights

Use calculated insights to analyze loyalty and sales order behavior and to populate attributes that
are used in downstream segmentation and activation. For more information, see
[Enhance Data with Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_insights.htm&type=5).

## See Also

- [Prerequisites](https://docs.mulesoft.com/retail/latest/prerequisites)

- [MuleSoft Accelerator for Retail](https://docs.mulesoft.com/retail/latest/)
