---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54c46d3dbd04af6aa5dcd90cab779de902f2d80bbce4c37444e348cde73ef4f5
title: Create a Broadcast Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_create_broadcast_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_create_broadcast_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b56303f7962aeb9580d6c201930e9e9bf025a520490b86d20baf8eaf5adc41fe
description: Use broadcast flows with dynamic segments to quickly reach large, targeted audiences. For example, notify affected customers about flight delays or reservation changes.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create a Broadcast Flow

Use broadcast flows with dynamic segments to quickly reach large, targeted audiences. For example, notify affected customers about flight delays or reservation changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

1. Navigate to the Flows tab from the Automation app, and click **New**.
2. Search for and select **Broadcast Flow**.
3. In the Start element, select the dynamic segment that you want to use.
4. Configure how you want to determine the individual's contact points.
    1. Specify the DMO that contains a reference to the individual you want to use.
    2. Specify either an email value or the DMO that contains the email.
    3. Specify either a phone number value or the DMO that contains the phone number.
    4. Add additional filters.
5. To run a broadcast flow asynchronously, in the Start element, select **Async** as the run type. With asynchronous broadcast flows you can add Wait elements to the flow. If an asynchronous broadcast flow is referenced in another flow through a subflow element, the asynchronous broadcast flow starts in a separate transaction while the parent flow continues.
6. Add an action, like Send to Journey, to send your message out to the individual.
7. Activate the flow.