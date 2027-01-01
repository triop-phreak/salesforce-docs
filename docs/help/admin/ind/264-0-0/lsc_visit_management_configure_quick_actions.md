---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00f91021b3629300c21aa398f064e362b9aec91c38df5ba4ec7a5ee9a19fb7cc
title: Configure Quick and Custom Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_configure_quick_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_configure_quick_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c3d72e456f8f7a16f649906f0cf76f1ebe62f465e3e4ac5af1f4a3c24f0c6f5
description: Understanding the available actions for the Visit record page helps you set up the right configuration for your visit management workflow.
products:
  - Life Sciences
release: "264"
---
# Configure Quick and Custom Actions

Understanding the available actions for the Visit record page helps you set up the right configuration for your visit management workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Available actions for the visit record page:

- **Standard Actions**: Delete
- **Quick Actions**: Inquiry, Email, Last Visit, Next Best Customer, View Online (mobile app only), Unlock (desktop site only)
- GoTo Custom Actions (mobile app only). See [GoTo Actions](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_goto_actions.htm&release=264.0.0&type=5 "GoTo actions take users from the Visit record page or list view to a specific section of Visit Engagement to complete tasks without scrolling.").

## Unlock Behavior for Group Visits

The Unlock action is available only on parent visits with a status of Completed. When a rep unlocks a parent visit, all child visits in the group are also unlocked and their statuses reset to Planned. Child visits can't be unlocked independently.

After unlocking, child visits that have signatures, samples, or other activity records can't be deleted.

To configure the Unlock action visibility, use Dynamic Actions with the filter: `Status Equal 'Completed' AND Parent Visit Equal 'Empty'`. This makes the action appear only on parent visits.

- **[GoTo Actions](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_goto_actions.htm&release=264.0.0&type=5)**  
    GoTo actions take users from the Visit record page or list view to a specific section of Visit Engagement to complete tasks without scrolling.
- **[Define Custom and Special Actions](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_define_custom_special_actions.htm&release=264.0.0&type=5)**  
    Configure the unlock action so specific profiles can unlock submitted visits from the desktop site.
- **[Add Actions with Page Layouts](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_add_actions_with_page_layouts.htm&release=264.0.0&type=5)**  
    Use page layouts to add actions to the visit record page when Dynamic Actions aren't turned on.
- **[Add Actions with Dynamic Actions](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_add_actions_with_dynamic_actions.htm&release=264.0.0&type=5)**  
    Use Dynamic Actions to add actions to the Visit record page so users see only the actions that are relevant to the current visit status and device.