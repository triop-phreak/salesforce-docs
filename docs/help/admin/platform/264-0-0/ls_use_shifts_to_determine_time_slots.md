---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39300992f4404710abc2cf8349e38b98a1b6a459ffd2f38f002d4de0c31537ee
title: Define Shift Rules in Scheduling Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_use_shifts_to_determine_time_slots.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_use_shifts_to_determine_time_slots.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3badd286f25de40cf3352bcc2d804184bf6ca154409b2499947f1004f48c77ba
description: To use shifts instead of the service territory member’s operating hours when determining available time slots, enable shift-specific rules in the scheduling policy.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Define Shift Rules in Scheduling Policy

To use shifts instead of the service territory member’s operating hours when determining available time slots, enable shift-specific rules in the scheduling policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Scheduling Policies, and then select **Scheduling Policies**.
2. Click **Edit** next to the scheduling policy you created.
    
    If you don’t create and use a custom scheduling policy in your flows or API calls, use the Default Appointment Scheduling Policy.
3. To use shifts instead of using the service territory member’s operating hours, select **Use service territory member’s shift**.
    
    If you select this option, then the operating hours aren’t considered regardless of whether the operating hours for the service territory member are defined.
4. To show the time slots based on the intersection of the service territory’s operating hours and shifts, select **Use service territory’s operating hours with shifts**.
    
    You can only select the Use service territory’s operating hours with shifts option after you’ve selected the Use service territory member’s shift option.
5. Save your changes.

#### See Also

- [Scheduling Policy Rules in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_scheduling_policies.htm&release=264.0.0&type=5 "Understand the scheduling policy rules that are available in Salesforce Scheduler.")