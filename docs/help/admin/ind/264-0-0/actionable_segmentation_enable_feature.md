---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6728629bac3a1d8c933acdb5fa437af5e6f01914988f1bacb9af7afabdae9ff3
title: Enable Actionable Segmentation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/actionable_segmentation_enable_feature.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_enable_feature.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d007f92692d294aa48fc54a7174585e1800a531efeeff9218cf3dd44b097732
description: To create and view actionable list definitions and lists, enable the Actionable Segmentation feature in Setup. After enabling this feature, you can create and activate actionable list definitions, and create actionable lists using these list definitions.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Enable Actionable Segmentation

To create and view actionable list definitions and lists, enable the Actionable Segmentation feature in Setup. After enabling this feature, you can create and activate actionable list definitions, and create actionable lists using these list definitions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Clouds that have Industry Sales Excellence and Query for Datapipelines User licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5984e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5984e60 ">To enable Actionable Segmentation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5984e60 ">
              <p>Actionable Segmentation</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Pipelines Base User</p>
            </td>

          </tr>
        </tbody>
      </table>

Before enabling Actionable Segmentation, ensure that you enable Data Pipelines, and assign the Actionable Segmentation, Data Pipelines Base User, and Query for Datapipelines User permission sets.

1. From Setup, in the Quick Find box, enter Data Pipelines, and then select **Get Started**. To find Data Pipelines in Setup, the Data Pipelines Base User permission set must be assigned to you.
2. Enable **Data Pipelines**.
3. From Setup, in the Quick Find box, enter Actionable Segmentation, and then select **Actionable Segmentation Settings**.
4. Enable **Actionable Segmentation**.
    
    When you enable Actionable Segmentation in Setup, an auto-installed app creation request is triggered and a CRMA application is created for Actionable Segmentation. This application provides the shared folder to save datasets associated with list definitions.
5. To view the auto-installed application for Actionable Segmentation, follow these steps:
    1. From Setup, in the Quick Find box, enter Auto-Installed, and then select **Auto-Installed Apps**.
    2. Click the **Apps** tab. You can view the application created for Actionable Segmentation here.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/images/icon_important.png)

Important Create the Actionable Segmentation application only using Auto-Installed Apps and not manually.