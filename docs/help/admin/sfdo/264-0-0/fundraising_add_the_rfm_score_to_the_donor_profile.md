---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b29866d613d76cd8dd9d3516be125dd8b13dfbeed51552535fc3bb59923fb04a
title: Add the RFM Score to the Donor Profile in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_add_the_rfm_score_to_the_donor_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_add_the_rfm_score_to_the_donor_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: faec15e55a3e9dab89d543a8115d9a49c16cdc8d5ea674450936efcaf33cabfa
description: To see the individual scores or aggregated RFM score, add it to the Related Records Detail Display on the Donor Profile.
products:
  - Nonprofit
release: "264"
---
# Add the RFM Score to the Donor Profile in Nonprofit

To see the individual scores or aggregated RFM score, add it to the Related Records Detail Display on the Donor Profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7716e36">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d7716e36 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d7716e36 ">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions with Nonprofit Cloud
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7716e81">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7716e84">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7716e81 ">To set up donor profiles:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d7716e84 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Fundraising_Admin permission set group</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Philanthropy and Partnerships app, edit the Donor Profile account page.
2. Select the Donor Giving Summary (Related Records Detail Display) pane.
3. To add the RFM score to this pane, click **Add Group** | **New Group**
4. In Choose Fields, select **Recency Score**, **Frequency Score**, **Monetary Score**, and **Composite RFM Score**.
    
    If you want to show only the composite score, you can add the Composite RFM Score field to the existing Giving History rollup.
5. In the Group Name field, enter a name, for example, RFM Score, for this section of the Donor Giving Summary pane.
6. Save and activate the page as an app default.