---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52a6414865bc5890a2f70624193a84c8ae084c5631fcca36e8351ac2995d5df6
title: Enable Drop In Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_enable_drop_in_appointments_setting.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_enable_drop_in_appointments_setting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40bd69fe8f7839906b0eae28477986ac4f4e0433ed9d211f3a19d7182006c626
description: To manage customers who visit the branch without prior appointments, enable the Drop In Appointments setting.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Enable Drop In Appointments

To manage customers who visit the branch without prior appointments, enable the Drop In Appointments setting.

### Required Editions

Before enabling Drop In Appointments, complete the [prerequisites](https://help.salesforce.com/s/articleView?id=platform.ls_prereqs_drop_in_appointments.htm&release=264.0.0&type=5 "Before you enable the Drop In Appointments setting, complete these prerequisites.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Salesforce Scheduler Settings, and then select **Salesforce Scheduler Settings**.
2. Enable **Drop In Appointments**.
3. To match the skill and the skill levels of the service resources with the skill requirement of a work type while creating a waitlist, enable **Skill and Skill Level Matching**.
4. To show all waitlist participants in a single, unified list regardless of the service requested, enable **Simplified View**.
    
    When you enable Skill and Skill Level Matching, Lobby Management segments the waitlist view by work type groups. Simplified View removes this segmentation making sure that your greeters can easily view the priority of participants across the waitlist.