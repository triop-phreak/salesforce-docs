---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 777804674de17748b5beacfb94810aee5d8d40d7f1b7fcc78c5265a3fca73fe2
title: GoTo Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_quick_action_management_goto_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management_goto_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1efbb699a737d384a30068cea74ff02380bbe38903bc374e8613abf01a07a8b
description: GoTo actions take users from a visit record page or list view to a specific section of Visit Engagement to complete tasks without scrolling.
products:
  - Life Sciences
release: "264"
---
# GoTo Actions

GoTo actions take users from a visit record page or list view to a specific section of Visit Engagement to complete tasks without scrolling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

GoTo actions are currently only supported for Visit Management. Configure them as custom actions with the **Action Type** set to **App** and the **Target Type** set to **Internal**.

The **Target Parameters** field specifies the object name of the section to scroll to on the Visit Engagement page. If you leave this field blank, the page opens without scrolling.

The value in the **Target Parameters** field is the API name of the section component to scroll to. The following are examples of common values.

- `ProviderVisitRqstSample` — scrolls to the Practitioners section
- `ProductDisbursement` — scrolls to the Samples section
- `PresentationForum` — scrolls to the Content section

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note GoTo Visit Actions aren't supported on the home page.

For setup instructions, see [Create a GoTo Action](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_create_goto_action.htm&release=264.0.0&type=5 "Create a GoTo action to navigate from the Visit record page or list view to a specific section of Visit Engagement.") and [Hide GoTo Actions](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_hide_goto.htm&release=264.0.0&type=5 "Visibility filters for GoTo actions prevent them from appearing in the wrong context, such as on completed visits or the desktop site, keeping the action wheel relevant to active mobile visits.").