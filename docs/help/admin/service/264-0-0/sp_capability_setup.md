---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbfac9e2e1a164fb14f1fef52a77b297fa9736284766cc5e45ad9d01caefc1ee
title: Service Assistant Capabilities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_capability_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_capability_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5601f4c64ff460efcc8c6cebf3e5228a55c43a0b7ba1206edf23852317f63b1
description: Set up optional capabilities, like Case Catch-Up & Insights and Service Replies, that give service reps more resolution assistance in the Service Assistant component.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Service Assistant Capabilities

Set up optional capabilities, like Case Catch-Up & Insights and Service Replies, that give service reps more resolution assistance in the Service Assistant component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Capabilities are existing Salesforce features that also appear in the Service Assistant component, alongside the service plan. Each capability is optional and has its own setup steps and permissions, so set up only the ones that fit your business.

Capabilities don't require the general Service Assistant setup or an agent. You need the Service Planner and Adaptive Experience add-on licenses, Service Assistant turned on for the object, the Service Assistant component on the record page, and the Service Assistant User permission set for your service reps.

If you use a capability with service plans, the plans and the capability operate independently. The content of the capability and the service plan don't serve as grounding sources for each other.

Be sure to review the full reference details for each capability in [Service Assistant Capabilities](https://help.salesforce.com/s/articleView?id=service.sp_capability.htm&release=264.0.0&type=5 "Extend Service Assistant with optional capabilities that give service reps more resolution assistance in the component in addition to a service plan.").

- **[Set Up Case Catch-Up & Insights (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_ccui_setup.htm&release=264.0.0&type=5)**  
    Turn on the Case Catch-Up & Insights capability in the Service Assistant Setup page and then activate and configure each insight's associated prompt template.
- **[Set Up Service Replies for Service Assistant (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_sr_setup.htm&release=264.0.0&type=5)**  
    Turn on Service Replies for Service Assistant for Messaging to have Service Replies populate directly in the Service Assistant component alongside the service plan steps.
- **[Set Up Conversation Catch-Up for Service Assistant (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_ccu_setup.htm&release=264.0.0&type=5)**  
    Set up Conversation Catch-Up to give service reps an AI-generated summary of an in-progress messaging session or voice call when they join the session or call.