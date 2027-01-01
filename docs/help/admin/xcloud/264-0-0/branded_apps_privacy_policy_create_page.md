---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd6a5e598a59d01ba2cffc5d00cf2b22eeaea98bfb3819de3dcbc048cf79499a
title: Create a Privacy Policy Page in Experience Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_privacy_policy_create_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_privacy_policy_create_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4f835305c04b69202f9275a20bb1b607873f50d98cf0819c52c59a152bb7ecc
description: In Experience Builder, you can create a privacy policy page and link to it from within your Mobile Publisher for Experience Cloud app.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Create a Privacy Policy Page in Experience Builder

In Experience Builder, you can create a privacy policy page and link to it from within your Mobile Publisher for Experience Cloud app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22474e25">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22474e25 ">To customize an Experience Cloud site:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22474e25 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences<p>OR</p>
                </li>
                <li>Be a member of the site AND View Setup and Configuration AND an experience admin,
                  publisher, or builder in that site</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22474e25 ">To publish an Experience Cloud site:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22474e25 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences<p>OR</p>
                </li>
                <li>Be a member of the site AND an experience admin or publisher in that site</li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

Use these steps to set up a publicly available privacy policy page and a customizable User Profile menu. From the customizable User Profile menu, you can add a menu item that links to your privacy policy page.

1. In Experience Builder, click the **Pages** menu on the top toolbar, and then click **New Page** at the bottom of the menu.
    
    ![Pages menu with New Page button highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/ec_builder_new_page.png)
2. From the New Page window, select **Standard Page**.
3. Select a layout and click **Next**.
4. In the Name field, enter Privacy Policy.
5. Enter the URL for your privacy policy, or keep the auto-generated URL.
6. Click **Create**. The Privacy Policy page opens in Builder.
7. Click the **Page Properties** icon.
    
    ![Page Properties icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/ec_builder_page_properties_icon.png)
8. On the Properties tab, from the Page Access field, select **Public**, and then close the Pages panel.
    
    ![Properties tab with Page Access field highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/ec_builder_page_access_setting.png)
9. Add your privacy policy content to the page.
10. Click the header component on the canvas to open its property panel.
11. From the User Profile Component field, select **Customizable User Profile Menu**.
    
    ![Property Panel with Customizable User Profile Menu option selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/ec_builder_user_profile_component.png)
12. Publish your site.