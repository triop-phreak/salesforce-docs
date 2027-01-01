---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a575d39c2042b0cfbf713e16c566752a2fa91abb0b04f3cd67f8f52aaa40ceb
title: Turn On Guest User Access to a Grantmaking Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_turn_on_guest_user_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_turn_on_guest_user_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fe9e2de0357a19f55bafc126dfcaa605bc9f3cb1d71eb812573b9bc6dfc0501
description: Make funding opportunities (and other grantmaking objects) available on sites for guest users in your Salesforce org.
release: "264"
---
# Turn On Guest User Access to a Grantmaking Experience Cloud Site

Make funding opportunities (and other grantmaking objects) available on sites for guest users in your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8220e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8220e71 ">To turn on Grantmaking:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8220e71 ">Grantmaking Manager permission set</td>

          </tr>
        </tbody>
      </table>

1. Enable [Grantmaking](https://help.salesforce.com/s/articleView?id=ind.psc_enable_grantmaking_settings.htm&type=5&language=en_US).
2. [Create a Grantmaking Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.grmk_set_up_grantmaking_site.htm&type=5&language=en_US). This example uses the Grantmaking template, but you can use these steps for any Experience Cloud site.
3. Go to the new Experience Cloud site's Builder.
4. Click the **Theme Navigation Menu** and click **Edit Default Navigation**.
5. Provide access to guest users to use the Funding Opportunities tab.
    1. Click the **Funding Opportunities** tab.
    2. Select **Publicly available**.
    3. Click **Save Menu**.
    4. If you're creating a list view for guest users, select that list view as the default list view.
6. Go to **Settings** > **General**uicontrol>
7. In the Public Access section, select **Guest users can see and interact with the site without logging in**.
8. To save the changes, click **Publish**.
9. In the Guest User Profile section, click the link to the guest user profile for this site.
10. In the guest user profile for this site, go to **System Permissions** and select the **Manage Funding Awards** permission.
11. In the guest user profile for this site, go to **Object Settings** > **Funding Opportunities**.
12. For Tab Settings, turn on access.
13. If needed, create a Page Layout Adjustment for Funding Opportunity, specifically for guest users.
14. Turn on **Read** Object Permissions.
15. Turn on **Read** access to the desired Field Permissions.
16. Give the new Experience Cloud site’s guest user read only sharing access to the desired Funding Opportunities. See [Guest User Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_sharing_rules_guest.htm&type=5&language=en_US).
17. Save your changes.