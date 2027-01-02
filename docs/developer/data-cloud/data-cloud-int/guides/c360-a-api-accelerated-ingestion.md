---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a56bba71e26fda331b3ed4765a63bb7d151da3407c2e7797f991a1e0b427a927
title: Accelerated Data Ingest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/c360-a-api-accelerated-ingestion.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-api-accelerated-ingestion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e33bcb871805a93635d79ac05ab1a571081c92cfd26dd56dd8c9b03899c4616
products:
  - Data 360
---
# Accelerated Data Ingest

Data 360 allows ingesting CRM data directly into the Real-time layer. This eliminates the need to wait for the standard Data 360 pipeline to process the data. As a result, organizations can access fresh and updated 360-degree user profiles instantly, facilitating effective agentic conversations and triggering timely user communications without delays.

With this feature enabled, after CRM data is ingested into Data 360 DLOs using the Salesforce CRM connector, the data becomes available in the real-time layer within approximately one minute of landing in the DLO. This ensures that the ingested data is ready for real-time operations, including real-time identity resolution, real-time insights, real-time segmentation, and real-time actions.

**note:** The one-minute delay is expected but not guaranteed by an SLA.

## Use Cases

- **Agentforce service agents**: Give Agentforce agents access to fully up-to-date CRM profile data so they can respond to customer issues with current context.
- **Proactive notifications and alerts**: Send real-time notifications based on Salesforce CRM updates, such as changes to a customer's profile or the status of an eCommerce order.
- **Web and mobile personalization**: Ensure personalization recommendations and decisions reflect the latest CRM data, such as recent changes to a customer's profile or eCommerce order status, so every interaction is relevant and timely.

## Enable Accelerated Data Ingest

1. When creating or editing a Real-Time Data Graph, go to the **Real-Time Consumption Limits** screen.

2. Under Real-time Data Ingestion, select **Process all non-web and non-mobile data streams in real time**.

3. Expand **Advanced Controls** and select **Salesforce CRM connector data**.

4. Click **Save**.
