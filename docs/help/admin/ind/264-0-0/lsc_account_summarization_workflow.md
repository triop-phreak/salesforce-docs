---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d816158f702032a845300ef1fc80f580572d7705e22d29f5e019a2ab6bfbfd93
title: Account Summarization Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_summarization_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec88e4a36e11764aac2d1257510ff539b786f6e72558192a0d84bcb1276a3f3a
description: Account Summarization helps sales reps stay informed and prepared for provider visits with agent-generated summaries of the latest changes that have taken place in account since the user’s last interaction with the account. The agent-generated summaries are available on both on the web and in the mobile, and supports both online and offline viewing in the mobile.
products:
  - Life Sciences
release: "264"
---
# Account Summarization Workflow

Account Summarization helps sales reps stay informed and prepared for provider visits with agent-generated summaries of the latest changes that have taken place in account since the user’s last interaction with the account. The agent-generated summaries are available on both on the web and in the mobile, and supports both online and offline viewing in the mobile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise and Unlimited Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement, Agentforce for LifeSciences Cloud, Einstein GPT Prompt Builder, and Einstein GPT Platform Add-on licenses, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

By default, when the user interacts with the account for the first time, the summary generated shows the account’s key information and all the updates that have taken place in the record in the last 90 days.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note You can configure the period of time for which summary changes are captured by customizing the Generate Provider Account Territory Summary autolaunched flow.

The Account Summarization solution consists of flows, invocable actions, batch jobs, prompt templates, and cross-object graphs that all work together to summarize a provider account and its related records for the current user and the territory the account is part of.

The batch job and object meta data cache configurations help ensure that users have access to account summaries at all times. The batch job generates summaries at regular intervals, while the object meta data cache configurations sync the Provider Account Territory Summary records across the web and mobile devices, thereby enabling users to view the summaries even when they're offline.

## Account Summarization Cross-Object Graph Template

Cross-object graphs represent a set of objects, and relationship between the objects, where the account-related information is stored. The graphs also contain information about the specific fields whose updates are fetched in the summarization flow.

Account Summarization cross-object graphs have the Account object as the root node. The records of the objects that are configured in the cross-object graph are sorted by the descending order of the last modified date.

You can create cross-object graphs with a predefined Account Summarization template that offer a complete view of the account and all its related objects. To get summaries of the latest changes in a record, you must enable history tracking for the fields configured in the template. To pass on relationship information to the Summarization flow, you must configure the graph as the org default or for specific profiles.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The org default and profile configuration uses the Admin Console hierarchical framework. Before you configure it, review how precedence works and the related considerations in [Hierarchical Settings in the Admin Console](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_console_hierarchical_settings.htm&release=264.0.0&type=5 "Several Life Sciences Cloud Admin Console configurations use a hierarchical framework, so you can define settings at the org default level or override them for specific user profiles. Review how precedence works and the current considerations before you plan your configuration.").

## Run Account Summarization Batch Job Flow

The Run Account Summarization Batch Job schedule-triggered flow runs on a daily cadence and calls an action to run the Summarize Provider Accounts batch job. You can customize the date, time, and frequency of the flow according to your preference.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The Run Account Summarization Batch Job is a template flow. As a prerequisite for generating summaries, you must save it as a new flow, and give it a label and API name.

## Summarize Provider Accounts Batch Job

The Summarize Provider Accounts batch job helps summarize the active provider accounts in bulk by launching the Generate Provider Account Territory Summary flow.

## Generate Provider Account Territory Summary Flow

The Generate Provider Account Territory Summary flow calls the Get Object Relationship Data invocable action and the Get Life Sciences Configuration Field Names and Values invocable action to fetch data from the cross-objects graphs configured for Account Summarization. The output from the invocable action is passed into the Summarize Provider Account Related Information prompt template to generate the account summary.

## Summarize Provider Account Related Information Prompt

The Summarize Provider Account Related Information prompt template generates summaries of the objects and fields configured in the cross-object graph, and formats and categorizes the output in the following JSON format.

```json
{"keyInfo": [{"sectionName": "","sectionData": [{"data": ""}]}],"changeInfo": [{"sectionName": "","sectionData": [{"data": ""}]}]}
```

The summary information is stored in the Provider Account Territory Summary records and displayed on the account’s record page on the web, and in the account’s profile on the iPad.

#### See Also

- [View a Smart Summary of an Account](https://help.salesforce.com/s/articleView?id=ind.lsc_account_management_account_summary.htm&release=264.0.0&type=5 "Stay up to date and ready for provider visits with Einstein-generated summaries of an account’s key details and the latest updates.")