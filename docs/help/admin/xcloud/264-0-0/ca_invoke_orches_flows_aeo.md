---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9424d1e4128a89b39ad4fb54c459b9a9fdb27c43bece91d59627713de4b0a22e
title: Invoke the Flows for Actionable Event Orchestration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ca_invoke_orches_flows_aeo.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ca_invoke_orches_flows_aeo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 545fdacd66944613eff80a0121689ec8189b4d51ab8ca7daeaf91c6d7b72b0d2
description: Send Events to the actionable event orchestration by invoking the flows for connected assets.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Invoke the Flows for Actionable Event Orchestration

Send Events to the actionable event orchestration by invoking the flows for connected assets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud and Manufacturing Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.ca_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

To trigger these orchestrations, send the event payload to one of the following endpoints. For the payload structure, review the structural example for the event data template in each flow.

Use the Orchestration Inbound Events REST endpoint:

POST /services/data/vXX.X/connect/orchestration/inbound-events/

Or, publish the event using the Actionable Orchestration Source Event platform events endpoint:

POST /services/data/vXX.X/sobjects/ActionableOrchSourceEvent/

For more information, see the [Actionable Telematics Event Business API and Platform Events documentation](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_apis_and_platform_events.htm&type=5&language=en_US).