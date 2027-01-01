---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 063713c4c3324ae8ed9f84e67b7e02752162e3637b857580405386c877de4e27
title: See Where Actions Are Used in Agentforce Builder and Prompt Builder (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_automation_app_action_hub_details_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_automation_app_action_hub_details_page.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c50522ca7fbb403df7e8ac784ad3b28fbb86bdb3d166273e1d7c157ccd7a1c0c
description: Find which Agentforce agents and prompt templates reference standard and custom invocable actions by using the Action Hub tab in the Automation Lightning app. Previously, the Action Hub tab only showed action usage across Flow Builder. Check the Usage tab to view specific agents and prompt templates that reference an action before you make changes. Track execution counts for flows, Apex, and REST invocations that use this action.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# See Where Actions Are Used in Agentforce Builder and Prompt Builder (Beta)

Find which Agentforce agents and prompt templates reference standard and custom invocable actions by using the Action Hub tab in the Automation Lightning app. Previously, the Action Hub tab only showed action usage across Flow Builder. Check the Usage tab to view specific agents and prompt templates that reference an action before you make changes. Track execution counts for flows, Apex, and REST invocations that use this action.

**Where:** This change applies to Lightning Experience in Essentials, Professional, Enterprise, Performance, Unlimited, and Developer editions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note The Action Hub is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer’s sole discretion.

**How:** From the Automation Lightning app, select the **Action Hub** tab. Click an action to view its detail page. The detail page includes the action's execution metrics in the last 14 days along with label, type, Rest API endpoint, and description. The Usage tab displays the list view for Agentforce Builder and Prompt Builder, in addition to Flow Builder. Click the agent label or template name listed under the Agentforce Builder or Prompt Builder tab to open the referenced item directly in its builder interface.

![Action Hub details page of Send Email action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/automate/rn_automate_ala_action_hub_details_page.png)

#### See Also

- [_Salesforce Help_: Automation App: Action Hub (Beta)](https://help.salesforce.com/s/articleView?id=platform.automate_ala_action_hub_list_detail.htm&type=5&language=en_US)