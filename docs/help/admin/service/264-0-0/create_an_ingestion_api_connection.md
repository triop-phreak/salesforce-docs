---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77c4b09f472bec2195fdcd7a85ecaa9a860fe3439dce60a409a5c770b0d12fd7
title: Create an Ingestion API Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/create_an_ingestion_api_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.create_an_ingestion_api_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8ef28468bae538cfcd12ac77c809f435f1e531ead004d559cf1629805ca654d
description: Configure the Ingestion API to push data from external systems into Data 360. This is used for high-volume event data, such as product telemetry or customer activities.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Create an Ingestion API Connection

Configure the Ingestion API to push data from external systems into Data 360. This is used for high-volume event data, such as product telemetry or customer activities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Available in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">additional add-on licenses</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">LWR</a> and <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;language=en_US&amp;type=5" target="_blank">Aura</a></td></tr></tbody></table>

Make sure that you have Data 360 Admin permissions.

Ingestion API is a REST API that supports two interaction patterns: bulk and streaming. The streaming pattern accepts incremental updates, while the bulk pattern accepts CSV files for periodic syncs. The same data stream can handle both interaction patterns.

1. Go to Data 360 Setup and select **Ingestion API** or select the **Ingestion API Connector**.
2. Click **New** and provide a descriptive API Name for the connection.
3. Define the schema for the incoming event data.
4. Generate and secure the necessary API authentication credentials.
5. Configure the external system to use the new Ingestion API endpoint.

#### See Also

- [Ingestion API](https://help.salesforce.com/s/articleView?id=sf.c360_a_ingestion_api.htm&language=en_US)