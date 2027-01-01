---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ee517090d0157b571783ff09c26d4cfb55730f7606bf8b4c5fc8d24495b27eb
title: View Pricing Data Using Lightning Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_view_pricing_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_view_pricing_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b28e8278d4dbecc7f7aac35f0ca8bfae1cfc7eec8c8672bf47e11ee880eb583e
description: Use dedicated Lightning components to view your data in either grid-like layout or move it back to list view.
products:
  - Revenue Cloud
release: "264"
---
# View Pricing Data Using Lightning Components

Use dedicated Lightning components to view your data in either grid-like layout or move it back to list view.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57988e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57988e82 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57988e82 ">
              <p>Be a member of the site AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a
                member of the site AND an experience admin, publisher, or builder in that site</p>
            </td>

          </tr>
        </tbody>
      </table>

By default, the data displayed on the price book entry and the price adjustment record pages are set to grid view.

1. From App Launcher, find and select **Price Management**.
2. Open any price book entry or price adjustment record page.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_tip.png)
    
    Tip For faster access to price books, search for and select **Price Books** from the App Launcher. To access price adjustment schedules, search for and select **Price Adjustment Schedules**.
3. Click ![Edit page icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_edit_page_icon.png)and select **Edit Page**.
4. On the Builder app, select the Pricing List View component on the canvas.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note The Pricing List View component is the section that contains the list of entries in your record page. Refer to the image for more clarity.
5. Under the Pricing List View details, the checkbox to enable grid view is set by default.
6. To view your pricing data in list view mode, deselect **Show Grid View**.
    
    ![View pricing data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_view_pricing_data.png)

#### See Also

- [Standard Components for LWR Templates](https://help.salesforce.com/s/articleView?id=experience.networks_byo_lwr_components.htm&type=5&language=en_US)