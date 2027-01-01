---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40a76efa13074135e74174458ad18824e0a89d717134158ba9260f9c3d1f5078
title: Add Ratings Layout to the Account Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_ratings_add_ratings_layout_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_ratings_add_ratings_layout_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a1992c4f4d73bf54f1cba95cca66b28e51f82e02404db091df9f63f55d72b91
description: Show visual insights about account activity by adding the ratings layout to healthcare professional (HCP) and healthcare organization (HCO) accounts. Embed the Ratings component to the custom tab in the Lightning page and link it to the configured layout.
products:
  - Life Sciences
release: "264"
---
# Add Ratings Layout to the Account Record Page

Show visual insights about account activity by adding the ratings layout to healthcare professional (HCP) and healthcare organization (HCO) accounts. Embed the Ratings component to the custom tab in the Lightning page and link it to the configured layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24930e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24930e66 ">To set up and configure Ratings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24930e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Accounts**.
2. In the Accounts list view page, click the name of the HCP or HCO account.
3. To edit the page layout, click the ![Settings icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_gear.png) icon, and then click **Edit Page**.
    
    The Lightning App Builder opens.
4. Click the section where you want to add a Ratings tab.
    
    The Properties pane opens on the pane.
5. Click **Add Tab**.
6. After the new tab is added, click the tab to customize it.
    1. Select tab label as **Custom**.
    2. Enter a custom label. For example, Ratings.
    3. Click **Done**.
7. From the Components pane, in the Search field, enter the name of the Lightning component.
8. Drag the Ratings component to the page layout.
    
    Customize the record page layout by dragging components to rearrange them within the page.
9. Add properties to the Ratings component.
    1. Click the Ratings component you added earlier.
    2. In the Properties pane, from the dropdown, select the layout you created.
    3. Select **Group Product Ratings by Detail Type**.
10. Save your changes, and then click **Activation**.
11. In the Activation window, select whether to Assign or Remove your org as default, and follow the prompts to continue. You can also leave it as is and complete your activation.

To make this tab available in the mobile app, generate a metadata cache.

#### See Also

- [Mobile App Configuration for Ratings](https://help.salesforce.com/s/articleView?id=ind.lsc_ratings_database_schema_metadata_cache.htm&release=264.0.0&type=5 "Create object metadata cache configuration for supported Ratings objects in the Life Sciences for Customer Engagement mobile app. Generate a metadata cache to package the object metadata cache configuration into a downloadable metadata cache that the mobile app can use for online and offline access.")