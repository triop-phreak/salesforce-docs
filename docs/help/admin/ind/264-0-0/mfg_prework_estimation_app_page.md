---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6779c7334d2a316bf06b27cc59de5162dc54860df11e6536db30dd83c947c007
title: Set Up a Lightning App Page for Pre-work Estimation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_prework_estimation_app_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_prework_estimation_app_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd2a930a535266791404b37aacb417c1af376c06bc23add17bde6462765f15db
description: To let your service technicians generate pre-work estimates, create a Lightning app page in Lightning App Builder. Lightning app pages are supported both in the Salesforce mobile app and Lightning Experience.
products:
  - Manufacturing
release: "264"
---
# Set Up a Lightning App Page for Pre-work Estimation

To let your service technicians generate pre-work estimates, create a Lightning app page in Lightning App Builder. Lightning app pages are supported both in the Salesforce mobile app and Lightning Experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43282e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43282e72 ">To create and save Lightning pages in the Lightning App Builder: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43282e72 ">Customize Application </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter User Interface, and then select **Lightning App Builder**.
2. Click **New**.
3. Select **App Page** and click **Next**.
    
    ![Create app page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_pre_work_estimation_create_new_page.png)
4. Enter Pre-Work Estimation in the Label field, and then click **Next**.
5. Select **One Region** and click **Finish**.
    
    ![Select one region](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_pre_work_estimation_one_region.png)
6. Drag the Omniscript component on to the canvas.
7. In the component’s properties panel, provide the following details:
    1. Type: **team**
    2. Subtype: **createOrder**
    3. Theme: **Newport**
    4. Display: **Display OmniScript on page**
    5. Language: **English**
    6. Language Direction: **Left to Right**
8. Click **Save** then **Activate**.
9. In Page Settings, choose an icon for your page.
10. In Lightning Experience, add your page to Lightning Experience apps.
    
    For example, select **Manufacturing** from the list of available apps, and click **Add page to app**.
11. In Mobile Navigation, add your page to the mobile navigation menu. Use the arrows to move the page up or down.
    
    ![Add page to mobile navigation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_pre_work_estimation_mobile_navigation.png)
12. Click **Save**.

#### See Also

- [Create an App Home Page with the Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_create_app_page.htm&type=5&language=en_US)
- [Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_overview.htm&type=5&language=en_US)