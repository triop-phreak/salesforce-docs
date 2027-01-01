---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da5150f9a76888d995a58014cf3892c10f2472d6b1582019fc5b266bc4aa1990
title: Override the Default Marketing Planning and Operations Home Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_pln_oper_setup_page_overrides.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_page_overrides.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1377d8648228d263029d85d44185289ca75f2e2e40adfa3578a7d69e991d6b96
description: The Marketing Planning and Operations Home page uses the Command Center Lightning page type, which supports personalization by user group and profile. Create different versions of the Home page and assign each to the right users. For example, show reviewers only their pending reviews, or give marketing managers a custom dashboard of top trending goals.
products:
  - Marketing
release: "264"
---
# Override the Default Marketing Planning and Operations Home Page

The Marketing Planning and Operations Home page uses the Command Center Lightning page type, which supports personalization by user group and profile. Create different versions of the Home page and assign each to the right users. For example, show reviewers only their pending reviews, or give marketing managers a custom dashboard of top trending goals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_editions.htm&amp;release=264.0.0&amp;type=5" title="Marketing Planning and Operations requires specific Salesforce editions and licenses. Learn about the editions, licenses, and add-ons that provide access, including the add-on for planning agents.">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d64129e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64129e71 ">To customize pages on Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64129e71 ">
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Lightning App Builder, customize the Home page for a user group or profile, and then click **Save** | **Activate**.
2. Assign the activated page to your audience:
    - On the App and Profile tab, click **Assign to Apps and Profiles**, and then complete the steps to assign the page to the profiles that you want.
    - On the App and Group tab, click **Assign to Apps and Groups**, and then complete the steps to assign the page to the groups that you want.
3. To serve another audience, customize the page again and assign the updated configuration to those users.

#### See Also

- [_Salesforce Help:_ Lightning Page Types](https://help.salesforce.com/s/articleView?id=platform.lightning_page_types.htm&language=en_US)
- [_Salesforce Help:_ Public Group Considerations for Marketing Planning and Operations](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_groups_users.htm&release=264.0.0&type=5 "Users who belong to specific public groups can create marketing programs, act as compliance reviewers, and get personalized home pages. Create the public groups that your team needs, so they're ready to use.")