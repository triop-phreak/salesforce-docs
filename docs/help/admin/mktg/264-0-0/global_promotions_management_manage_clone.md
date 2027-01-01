---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd25f8e5dad5aa0aef7c60c8c8284f28eb8a38cbc7113f9c574aa346ba388e50
title: Clone Promotions with Global Promotions Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_manage_clone.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_manage_clone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e18fa174475a43abab8a2a1de0bb5410bc85b4f8b8f514c6df9ec0399588354
description: Marketing managers can clone seasonal and repetitive promotions. For example, if a promotion that ran during Christmas last year does well, the marketing manager can clone last year’s promotion, make changes for the current year, and activate the promotion. Cloning promotions is particularly useful when marketing managers want to run similar promotions at different times of the year.
products:
  - Marketing
release: "264"
---
# Clone Promotions with Global Promotions Management

Marketing managers can clone seasonal and repetitive promotions. For example, if a promotion that ran during Christmas last year does well, the marketing manager can clone last year’s promotion, make changes for the current year, and activate the promotion. Cloning promotions is particularly useful when marketing managers want to run similar promotions at different times of the year.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6698e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6698e70 ">To clone promotions that aren’t associated with loyalty programs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6698e70 ">
              <p>Promotion Designer Basic permission set</p>
              <p>Promotion Designer Extension permission set</p>
              <p>Data Cloud Segment Access for Promotion Designer permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_permission_sets_user.htm&amp;language=en_US" target="_blank">Object access required to select the Marketing
                  Cloud Engagement business unit</a></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6698e70 ">To clone promotions that are associated with loyalty programs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6698e70 ">
              <p>Loyalty Management permission set</p>
              <p><a href="https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_permission_sets_user.htm&amp;language=en_US" target="_blank">Object access required to select loyalty
                  promotion templates</a></p>
              <p>Data Cloud Segment Access for Promotion Designer permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_permission_sets_user.htm&amp;language=en_US" target="_blank">Object access required to select the Marketing
                  Cloud Engagement business unit</a></p>
            </td>

          </tr>
        </tbody>
      </table>

You can clone promotions from the Promotion Console app.

1. Open the promotion that you want to clone.
2. Click **Deep Clone**.
3. Enter the basic details of your new promotion, and click **Clone**.
    
    A new promotion is created.
4. Click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/dropdown_icon.png), and select **Edit**.
    
    The promotion opens in the Quick Promotion guided flow.
5. Change the promotion’s configuration if necessary.
6. On the Review and Activate step, click **Activate**.