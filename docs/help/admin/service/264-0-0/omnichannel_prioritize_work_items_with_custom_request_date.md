---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d569a24ca4383439d1be155bc7f9b307c3876f88166acbc5ff24b5955c9d745
title: Prioritize Work Items with Custom Request Date
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_prioritize_work_items_with_custom_request_date.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_prioritize_work_items_with_custom_request_date.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b743566ed0f728054898edd017e3d40e437c4119f341a0203f8033390a6a9830
description: Maintain the original priority of a work item even if it's rerouted or reassigned.
products:
  - Service Cloud
release: "264"
---
# Prioritize Work Items with Custom Request Date

Maintain the original priority of a work item even if it's rerouted or reassigned.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

By manually setting a custom request date and time, you can route work in the desired order based on the original request time, rather than the time it entered its current queue. Use the **Requested Date** field to define when the work was originally requested.

- This field accepts only variables of the date and time type.
- Use a date in the past for this variable. If the evaluated value is in the future at run time, the system ignores the input and doesn't set the value on the Pending Service Routing (PSR) object.
- This input is available when routing to a Queue, Skills, or an Agent. It isn't available when routing to an Agentforce agent or Einstein Bot.
- If you use additional skills, the timeout countdown begins based on the custom requested time.

## Impact on Reporting and AgentWork

Setting a custom request date and time has a direct downstream effect on your Service Cloud analytics.

- **AgentWork Object**: The value set in the flow is written to the customRequestedDateTime field on the PSR object. This value dictates how the RequestedDateTime field is populated on the AgentWork record when an agent accepts the task.
- **Speed to Answer**: Because the customRequestedDateTime field is used to calculate the time elapsed before an agent answers, using a custom timestamp impacts your Speed to Answer metrics. This reflection provides a more accurate representation of the customer's actual wait time from their initial point of contact.

- **[Configure Custom Request Date in Flow Builder](https://help.salesforce.com/s/articleView?id=service.omnichannel_configure_custom_request_date.htm&release=264.0.0&type=5)**  
    Add the original date a work item was requested using the Request Date option. This maintains the original priority of a work item even if it's rerouted or reassigned.