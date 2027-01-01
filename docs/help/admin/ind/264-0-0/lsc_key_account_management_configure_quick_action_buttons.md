---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e11c3230c5483177a23914a1dc990082225b5132d48698fea458c9b942f55e12
title: Add a Key Account Management Quick Action Button to a Page Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_key_account_management_configure_quick_action_buttons.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_key_account_management_configure_quick_action_buttons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc9905e8e940743327f57df794b8b24e59837f6f90afc8378c9743ed27ec84a3
description: Configure quick action buttons to let account managers add stakeholders to an account plan and connect participants and stakeholders.
products:
  - Life Sciences
release: "264"
---
# Add a Key Account Management Quick Action Button to a Page Layout

Configure quick action buttons to let account managers add stakeholders to an account plan and connect participants and stakeholders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37878e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37878e68 ">To edit account plan page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37878e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Account Plans**.
2. Select an account plan.
3. In the top-right of the page, click ![Gear](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_gear.png) and select **Edit Object**.
4. From Page Layout, click **Account Plan Layout**.
5. Under Salesforce Mobile and Lightning Experience Actions, click **Override the predefined actions**.
6. In the Account Plan Layout editor, go to the Mobile & Lightning Action section, and move the Import Stakeholder button from the palette to the editable part of the page.
7. Save your changes.
8. Repeat these steps to add the Assign or Unassign Participant button to the Account Plan Stakeholder page and the Assign or Unassign Stakeholder button to the Account Plan Participant page.

#### See Also

- [Quick Actions](https://help.salesforce.com/s/articleView?id=platform.actions_overview.htm&type=5&language=en_US)