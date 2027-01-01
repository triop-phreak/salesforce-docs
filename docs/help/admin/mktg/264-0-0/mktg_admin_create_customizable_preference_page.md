---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c9f9c3cc0148160c7bab861ffcaf09d49afca6f64589a22fbb4b4984bd9e13d
title: Turn On Custom Preference Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_create_customizable_preference_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_create_customizable_preference_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b7f1edd47791318d9414104713a435fc836a40e166aa94de128291cbd326bf6
description: If you enabled Marketing Cloud Next before April 2026, turn on custom preference pages. If you enabled Marketing Cloud Next after April 2026, you have this functionality by default.
products:
  - Marketing
release: "264"
---
# Turn On Custom Preference Pages

If you enabled Marketing Cloud Next before April 2026, turn on custom preference pages. If you enabled Marketing Cloud Next after April 2026, you have this functionality by default.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40067e50">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40067e50 ">To turn on custom preference pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40067e50 ">
              <p>Modify All Data</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Marketing Cloud Admin permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you turn on Custom Preference Pages, review these considerations:

- This change is permanent and can’t be undone.
- When you turn on custom preference pages, the legacy default preference pages no longer work. For each of your channels, Salesforce creates published default pages with the same subscriptions as your legacy pages. If you use a legacy default page URL anywhere, remove or update it.
- After you turn on custom preference pages, you can edit preference pages from the Consent tab or from the Content tab.

1. In Setup, search and select **Marketing Features**, and then select **Preference Page Customization**.
2. Turn on **Custom Preference Pages**.

After you turn on the functionality, you can customize any default pages that were created for you, or create new custom pages for each messaging channel that you use.