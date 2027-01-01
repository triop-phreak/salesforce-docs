---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7935519ba3102e9931a7d216d6d53ec4319644884c00a4a605be4349fe2a31b5
title: Enable Operating Hours for Service Territory Members for Work Type Groups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_enable_operating_hours_for_stm_for_wtgs.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_enable_operating_hours_for_stm_for_wtgs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f2552fdd508bcdcb9bd45b688fab681026cbd84df300f492360162ee5f42c31
description: To set hours for resources working on appointment topics, enable the Operating Hours for Service Territory Members for Work Type Groups preference.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Enable Operating Hours for Service Territory Members for Work Type Groups

To set hours for resources working on appointment topics, enable the Operating Hours for Service Territory Members for Work Type Groups preference.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note

- Before enabling the preference, make sure that you complete all the [prerequisites](https://help.salesforce.com/s/articleView?id=platform.ls_prereqs_operating_hours_for_resources_working_on_appointment_topics.htm&release=264.0.0&type=5 "To enable the Operating Hours for Service Territory Members to Work on Appointment Topics preference, your organization must meet certain prerequisites.").
- This feature uses the new Appointment Topic Time Slot junction object that’s now to be used in all development. Related Salesforce Scheduler flows also use this junction object.
- After you enable this setting, you can’t disable it.
- All the new orgs are provided with this setting enabled by default.
- When you enable this setting, there’s no loss of functionality.

1. From Setup, in the Quick Find box, enter Salesforce Scheduler, and then select **Salesforce Scheduler Settings**.
2. Enable **Operating Hours for Service Territory Members for Work Type Groups**.
3. Click **Enable** in the pop-up.
4. Transfer the customizations that you backed up.