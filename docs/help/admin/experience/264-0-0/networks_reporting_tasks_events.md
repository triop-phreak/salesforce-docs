---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f97dbbb9fff24b55d5b8aed95efc01be51219514b4e2099e9bf7d311a99a7ba
title: Allow External Users to Access and Report on Tasks and Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_reporting_tasks_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_reporting_tasks_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d86afac756625306c315a8e27b240907f5035fb6896d304c14195999f05d6cf
description: Take the following steps to give access to your portal and Experience Cloud site users to report on tasks and events.
products:
  - Experiences
release: "264"
---
# Allow External Users to Access and Report on Tasks and Events

Take the following steps to give access to your portal and Experience Cloud site users to report on tasks and events.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR, Aura, and Visualforce sites</a></td></tr></tbody></table>

1. From **Salesforce Setup**, access the **Object Manager**.
2. Access Tasks or Events, depending on which objects you must give access to.
3. Click **Fields & Relationships** | **Public** | **Set Field-Level Security**. Check all the profiles you’d like to have access to this field and click **Save**.
4. Click **Page Layout** and add the Public field to your Task or Event object’s page layout.
5. Click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note

- These steps allow you to make the Public field visible to external users. However, for tasks and events to show up in reports, the Public field must be checked when the task or event is created. You can [set up a flow](https://help.salesforce.com/articleView?id=flow_build.htm&language=en_US) to automatically check all new and edited tasks and events and being public. To include previously created tasks and events in reports, you must manually select the **Public** field.
- However, if you use the Tasks and Events standard report type, all activities are displayed regardless of whether the "Public" box is checked.