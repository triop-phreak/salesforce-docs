---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98609b9f241ed8844e2f13fd56ddfc8ce48db68292340975d7261be7a208b6b1
title: Cadence Considerations for Sales Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_considerations_sales_cadences.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_considerations_sales_cadences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64f13c745a07b66231ef66d39f6606e9127dc172a6ac87eeef0a130f098f4a70
description: Learn about considerations for using cadences in Sales Engagement.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Cadence Considerations for Sales Engagement

Learn about considerations for using cadences in Sales Engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

## Cadences

- Cadences support leads, contacts, and person accounts only.
- Before merging duplicate records, be sure none of the records you’re deleting are in a cadence.
- Tasks related to cadence steps are created and updated automatically. Users can’t edit these tasks, but they can delete them after the cadence step has been completed.
- The maximum number of steps in a cadence is 100.
- You can add up to 200 targets to a cadence at once, except when adding them from an opportunity. You can add only 20 opportunity contacts to a cadence at one time.
- When a lead converts, completed cadence tasks aren’t transferred to the Activity Timeline of the new contact, account, or opportunity.
- Before managers can create branched cadences based on call outcomes, an admin must map your org’s call result values in Sales Engagement Setup.
- When pre-defining an email template for a cadence step, you can only use Lightning email templates.
- Users can't add targets when the cadence has an automated email as the first step and the number of targets will cause them to exceed their daily limit of automated email.
- The limit of active cadence targets is 500,000 per Salesforce org. If your usage exceeds this amount, contact your Salesforce Account Executive for pricing.
- The Cadence field shouldn’t be used on lead, contact, or account search layouts in Lightning Experience and Salesforce Classic, or on list views in Salesforce Classic.
- The Cadence and Cadence Assignee fields on lead, contact, and person account records can’t be used to as field criteria in workflow rules and Process Builder.
- Cadence step trackers don’t support triggers, but you can use triggers on the related task records as a substitute.
- For these cadence step types, the system creates a task record. Users can't edit these records directly. The task records are marked complete when the user completes the related cadence step. There can be a slight delay between when the user completes the step and the task record is updated.
    - Send an email
    - Make a call
    - Create a task
    - Send an automated email
    - LinkedIn InMail
    - LinkedIn connection request
    - Platform screen flow

## Cadence Folders and Sharing

- To grant access to cadences, share the folder, not the cadence itself.
- If a user loses access to a cadence folder, they lose access to all cadences in that folder.
- If a user loses access to a cadence, the user can’t complete any in-progress steps from that cadence.
- Access to a cadence folder doesn’t grant access to email templates used in that cadence. Email templates used in cadences must be stored in folders accessible to the cadence target assignee.
- CRM Analytics dashboards display all cadence metrics regardless of whether the user has access to the cadence.
- To make sure that your users can access cadence folders, make sure that the Enable Enhanced Folder Sharing for Reports and Dashboards critical update is activated in Setup.