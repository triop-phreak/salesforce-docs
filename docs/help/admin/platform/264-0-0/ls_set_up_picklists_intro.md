---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce342ac78a0ea36907ecec78cb33b551b70ee6c6dcb5b78d83009c0cbbfa45b7
title: Configure State and Country Picklists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_set_up_picklists_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_set_up_picklists_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06f90d7718ac329358734b9399da05a3e77ce7caf93d05b71cc74574802c8aa9
description: Set up state and country picklists to let users select states and countries from a predefined, standardized list instead of entering state and country data into text fields.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Configure State and Country Picklists

Set up state and country picklists to let users select states and countries from a predefined, standardized list instead of entering state and country data into text fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

State and country picklists ensure that you have consistent data. It also makes it easier to use this data for reports. See [Implementing State and Country Picklists](https://resources.docs.salesforce.com/230/latest/en-us/sfdc/pdf/state_country_picklists_impl_guide.pdf) for more information.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note

- If you implement state and country picklists after setting up service territories and appointments, you must update the state and country in all service territories created before the implementation.
- Updating the state and country in all service territories created before the implementation also ensures no errors related to locations while saving changes to flow templates.
- When you edit existing appointments, update the state and country before saving. If you don’t update the state and country before saving, it can result in unexpected behavior.