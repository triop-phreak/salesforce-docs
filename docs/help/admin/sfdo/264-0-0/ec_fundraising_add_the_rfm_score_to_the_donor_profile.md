---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55837e4ef492509b9c2abe94e2a59355d7d74e1118274805033f730949719f76
title: Add the RFM Score to the Donor Profile in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_add_the_rfm_score_to_the_donor_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_add_the_rfm_score_to_the_donor_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd69fd8bb46d473c521d319c4fc9b1d45e30c43532c0bfff5cf5169c4ae28ef7
description: To see the individual scores or aggregated RFM score, add it to the Related Records Detail Display on the Donor Profile.
products:
  - Education Cloud
release: "264"
---
# Add the RFM Score to the Donor Profile in Education

To see the individual scores or aggregated RFM score, add it to the Related Records Detail Display on the Donor Profile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59134e36">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d59134e36 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d59134e36 ">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
                and <strong>Developer</strong> Editions with Education Cloud</p>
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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59134e84">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d59134e87">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59134e84 ">To set up donor profiles:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d59134e87 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full Access permission set</a></p>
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