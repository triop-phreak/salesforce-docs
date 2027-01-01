---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99323dfd0101e5b852d7c36ff7f2164a4378e2772b08b6fcb710aabe26c60503
title: Post Call Automation Best Practices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/ci_ia_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.ci_ia_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d258c50db177f6735f80848514622a0fe92c8e797171ed51f397f3ed50b8ca61
description: Make the most of your AI workflows for your conversation data by considering these best practices and nuances.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Post Call Automation Best Practices

Make the most of your AI workflows for your conversation data by considering these best practices and nuances.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Einstein Conversation Insights, which is available in <strong>Starter</strong>, <strong>Pro</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales</strong> Editions</td></tr></tbody></table>

## General post call automation recommendations

Make sure to wait until transcripts and insights are available before using them in flows or other places. This can take hours if you’re trying to access processed transcripts. For faster access to transcripts, you can set the transcript type to the Raw transcript type instead. The Raw transcript type is limited to video calls only.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note We don't recommend using triggers on the **IntelligenceScore** field from event entities or other indirect indicators of transcript readiness. These fields may be generated through independent, asynchronous processes and don't guarantee that a transcript is available.

Permission issues can prevent users from accessing the transcript or call data. Make sure the user calling the action has access to the voice or video call.

The same guidelines with using [ECI in general](https://help.salesforce.com/s/articleView?id=sales.ci_start.htm&language=en_US) apply to post call automation. For example, video calls must be over a minute long to be processed.

## Add actions that run asynchronously and before database saves when creating flows

![Flow Builder screenshot showing an asynchronous flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/call_coaching/eci_async_flow_shot.png)

Have actions in flows run asynchronously instead of scheduling them to run immediately. This can help ensure that the transcript, insights, and other elements are processed and available.

Another benefit of actions that run asynchronously is error handling. If there are any errors, we run the risk of losing data in synchronous paths. Asynchronous paths don’t have that problem.

Make sure to add conversation actions in a flow before saving to the database. We retrieve conversation data from external sources, so adding actions after database saves can interfere with obtaining transcripts and insights.

## Getting conversation data into Prompt Builder

Using ECI invocable actions directly in Prompt Builder is limited. However, you can create a flow that’s triggered by a prompt, and use the conversation actions there.

## Take advantage of out of the box flows

Two types of flows related to call transcripts are available out of the box:

- Get Call Transcripts to Ground Data for Emails
    
    Retrieves the call transcript for a voice or video call and builds a set of grounding data for email prompts.
- Post Call Recap Emails
    
    Sends a recap of a call as an email to internal users who participated in the call. This flow is available as an example template and needs to be customized in order to be used by your sales teams.

You can access these flows from the Flows page in Setup, and modify them in Flow Builder.

![Out of the box flows on Flows setup page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/sales_productivity/images/call_coaching/eci_setup_flows.png)

You can leverage these flows in places like Prompt Builder. Your reps can then use ECI data to help draft sales emails or post-call recap emails.

To use these flows, enable the feature from the General Settings page under Einstein Conversation Insights in Setup.