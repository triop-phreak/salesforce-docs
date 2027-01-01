---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ea606398a20e53dd9047c31dc0ef2adbf0c39d833ac1c5064b409c7cef99441
title: Add Quick Actions to the Case Page Layout for Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/case_interaction_add_actions_to_page_layout_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.case_interaction_add_actions_to_page_layout_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69eaa5486047302552a60c0705ca92029a7f783c24fc068248d1c5995924b9d1
description: Make actions available to your service reps by adding them to the Salesforce Mobile and Lightning Experience Actions section in the case page layout.
products:
  - Service Cloud
release: "264"
---
# Add Quick Actions to the Case Page Layout for Lightning Experience

Make actions available to your service reps by adding them to the Salesforce Mobile and Lightning Experience Actions section in the case page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110167e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110167e58 ">To edit a page layout:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110167e58 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

You can add standard actions and custom actions to the page layout. When you create a custom action, it appears in the palette.

You can drag actions from the palette to the page layout.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)

Important You can add an LWC quick action to the highlights panel of a case record page if you create it as a dynamic action in Lightning App Builder. You can't use the page layout to add an LWC quick action to the highlights panel of a case record.

1. From Setup, click the **Object Manager** tab. Select **Cases**, and then open the **Case Page Layouts** setup page.
2. Select the page layout that you want to add the action to, and then click **Edit**.
3. Add quick actions to the case page layout.
    1. Click **Mobile & Lightning Actions**.
    2. Drag the action into the Salesforce Mobile and Lightning Experience Actions section, and then place the action where you want it to appear.
        
        ![Case Page Layout showing how to drag a field into the Mobile and Lightning Actions section](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/case_interaction/case_interaction_drag_action_to_page_layout_lex.png)
    3. Save your changes.