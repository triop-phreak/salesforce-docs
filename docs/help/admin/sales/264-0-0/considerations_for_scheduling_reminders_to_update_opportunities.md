---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9dfbceb251010f515d5230906ae0d22089d741c20f089e2d389bab98035de36e
title: Considerations for Scheduling Opportunity Update Reminders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/considerations_for_scheduling_reminders_to_update_opportunities.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.considerations_for_scheduling_reminders_to_update_opportunities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d167000dd06d0efe63a8e25cb4f50cb9a5fe73c61234913c46af67dfc59a43c4
description: Review considerations for scheduling opportunity update reminders.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Scheduling Opportunity Update Reminders

Review considerations for scheduling opportunity update reminders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- In the update reminder email, the View Details button links to Report Home, where users can create a report of their teams’ opportunities.
- Users at the top of the portal role hierarchy receive reminders even when they don’t have access to an opportunity. The top role in a portal hierarchy depends on how many users you set up in the hierarchy. With three roles, the top role is Partner Executive, and with two roles, the top role is Partner Manager. To prevent sending reminders to users in the Partner Executive or Partner Manager roles, remove them from the highest portal role.
- When you have only one role in your portal hierarchy, you can’t remove a user from the role. To stop sending reminders to an executive or other user, in your personal settings, go to My Update Reminder and change the Recipients setting to Myself only.
- So that your users can control which individuals receive opportunity update reminders, create at least two portal roles.