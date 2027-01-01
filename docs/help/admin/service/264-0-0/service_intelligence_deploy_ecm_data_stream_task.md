---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adf5da95236d3f85edab5cbfe18b1f30b0ca013234b0bed58e1e066f07d309b8
title: Deploy the Einstein Conversation Mining Insights Data Stream
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_intelligence_deploy_ecm_data_stream_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_intelligence_deploy_ecm_data_stream_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b568f1454b6f5987e260d947de7311ba89fa61f341236a619c583a04d786478c
description: If you have Einstein Conversation Mining enabled, you must deploy the Einstein Conversation Mining Insights data stream. This data stream is deployed using an ingestion API connector to include conversation insights data.
products:
  - Service Cloud
release: "264"
---
# Deploy the Einstein Conversation Mining Insights Data Stream

If you have Einstein Conversation Mining enabled, you must deploy the Einstein Conversation Mining Insights data stream. This data stream is deployed using an ingestion API connector to include conversation insights data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. In Data Cloud, go to the Data Streams tab and click **New**.
2. Under Other Sources, select Install Data Kits & Packages and click **Next**.
3. Select the **ServiceDK** data kit, check the entry for Einstein Conversation Mining Insights, then click **Next**.
4. Click **New Connector**.
5. Enter ECM\_SI for the **Connector Name** and click **Save**. If you don’t enter ECM\_SI for the name, the deploy fails.
6. Click **Next** for the next two screens, then click **Deploy**. When complete, the ECM\_SI-ConversationReasonExcerpt data stream is visible.