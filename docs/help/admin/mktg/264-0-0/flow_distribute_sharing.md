---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29dae3eb21513ec927c03a7c033dca6e909791337bf6e5be0d9605852ef3becf
title: Work with Marketing Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/flow_distribute_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.flow_distribute_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f4c286ec084b345d97f2b9d83866a7fad6c65f27d8b2c9dc45601010c8c2c0d
description: Flows are an independent object in Salesforce and they have a wide variety of use cases. In marketing, campaigns and flows are designed to work together to organize marketing efforts, automate content distribution, and report outcomes.
products:
  - Marketing
release: "264"
---
# Work with Marketing Flows

Flows are an independent object in Salesforce and they have a wide variety of use cases. In marketing, campaigns and flows are designed to work together to organize marketing efforts, automate content distribution, and report outcomes.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

A single campaign can contain multiple flows, but each flow relates to only one campaign. Changing the association for an active flow causes reporting and data stream issues. To change the campaign associated with a draft flow, update the Associated Record field on the flow record.

When a flow is related to a campaign, they share information. Keep these considerations in mind before you make changes.

- If there are multiple versions of a flow, only one version can be active. A paused flow is considered active.
- If there are multiple versions of a flow, the related campaign record shows the most recently activated version. If an old flow version appears on your campaign, activate the latest version, and then check the campaign again.
- If a flow is related to a campaign, the flow inherits the sharing settings for the campaign. When you delete a campaign, the sharing settings for each related flow revert to the flow record’s defined sharing rules. If no sharing rules are defined, the flow becomes private and is accessible only to the owner, Salesforce admins, and anyone with View All Non-Setup Flows or Manage Flow permissions.
- If you delete a campaign or flow, you remove the relationship but the other record remains intact.

- **[Add Structure and Logic to a Marketing Flow](https://help.salesforce.com/s/articleView?id=mktg.mktg_flow_elements_add_move.htm&release=264.0.0&type=5)**  
    A marketing flow contains elements that represent certain actions along a customer's journey. To create the structure, you can add, remove, and move elements around the flow canvas. To customize the customer experience more, you can also add logic, such as branching paths and exit rule filters.
- **[Pause and Edit a Marketing Flow](https://help.salesforce.com/s/articleView?id=mktg.mktg_flow_pause.htm&release=264.0.0&type=5)**  
    To make changes or fix issues with an active flow, pause the flow first.
- **[Share Standalone Marketing Flows](https://help.salesforce.com/s/articleView?id=mktg.flow_distribute_sharing_categorize.htm&release=264.0.0&type=5)**  
    Marketing flows that are related to a campaign inherit the campaign’s sharing settings. If a flow isn’t related to a campaign or the campaign is deleted, the flow is private by default. You can share standalone flows categorically with sharing rules, or share an individual flow manually.
- **[Comparison of Marketing-Oriented Flow Types](https://help.salesforce.com/s/articleView?id=mktg.mktg_flow_types_compare.htm&release=264.0.0&type=5)**  
    With Marketing Cloud Next, you can create several types of flows that help you implement your marketing use cases. When you add flows to your campaigns, it’s important to understand the abilities and usage considerations for each flow type.
- **[Flow Status Reference](https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_monitoring_your_flow_status.htm&release=264.0.0&type=5)**  
    The tasks that are available or restricted on a flow at a particular time are defined by its status. Individual flow occurrences generate their own statuses, which can help you understand why something didn't occur as expected.
- **[Flow Builder Features and Elements for Marketers](https://help.salesforce.com/s/articleView?id=mktg.mktg_flow_elements_reference.htm&release=264.0.0&type=5)**  
    Flow Builder is a tool for creating automation solutions to business challenges faced by various industries and roles. Marketers have access to portions of Flow Builder that are helpful for accomplishing marketing jobs.