---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f71af28bf70504e42924814dd69d9c2dd58819d4349002896995b6fe7903097
title: Create a Custom User Profile Menu Item for Your App’s Privacy Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_privacy_policy_menu_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_privacy_policy_menu_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ef2eb4bef528d86088a87d5024572984bca70d76354c73c459aff67aba152f7
description: In Experience Builder, you can customize the User Profile menu to include a menu item for your Mobile Publisher app’s privacy policy page.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Create a Custom User Profile Menu Item for Your App’s Privacy Policy

In Experience Builder, you can customize the User Profile menu to include a menu item for your Mobile Publisher app’s privacy policy page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18396e25">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18396e25 ">To customize an Experience Cloud site:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18396e25 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences<p>OR</p>
                </li>
                <li>Be a member of the site AND View Setup and Configuration AND an experience admin,
                  publisher, or builder in that site</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18396e25 ">To publish an Experience Cloud site:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18396e25 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences<p>OR</p>
                </li>
                <li>Be a member of the site AND an experience admin or publisher in that site</li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

1. In Builder, click **Settings**, and then select **Navigation**.
2. Click the dropdown at the end of Default User Profile Menu, and then select **Edit**.
    
    ![Navigation settings for Default User Profile Menu.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/ec_builder_navigation_edit_user_profile.png)
3. From the Menu Editor dialog, click **Add Menu Item**.
    
    ![Menu Editor window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/ec_builder_menu_editor.png)
4. In the Name field, enter Privacy Policy.
5. From the Type field, select one of these options.
    - If you created a privacy policy page in Builder, select **Site Page**, and then from the corresponding Page field, select your privacy policy page.
    - If you use an externally hosted privacy policy page, select **External URL**, and then in the corresponding URL field, enter the external page’s URL.
6. Select the **Publicly available** checkbox.
7. Save your menu item.
8. Click **Preview**.
9. From the User Profile menu, select **Privacy Policy** and review the content of your privacy policy page.
10. Publish your site.