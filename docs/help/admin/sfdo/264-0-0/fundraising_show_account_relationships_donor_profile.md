---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbe813964e160e5949116fc1e4501994826410b6bd4c2597f85a42a7476c6a8f
title: Show Account Relationships on the Donor Profile in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_show_account_relationships_donor_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_show_account_relationships_donor_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9159f0991f8b8a6a0d64e0eb99d5095ea7d89622e87032209075e3400e9eda0
description: To show account relationships on the donor profile, add a graph.
products:
  - Nonprofit
release: "264"
---
# Show Account Relationships on the Donor Profile in Nonprofit

To show account relationships on the donor profile, add a graph.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10244e36">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d10244e36 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d10244e36 ">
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10244e82">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10244e85">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10244e82 ">To set up donor profiles:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d10244e85 ">
            <p>Customize Application</p>
            <p>AND</p>
            <p>Modify All Data</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Fundraising_Admin permission set group</p>
          </td>

        </tr>
      </tbody>
    </table>

1. From Setup, in the Quick Find box, enter Actionable, and then select **Actionable Relationship Center**.
2. Click **New Relationship Graph**.
3. Under Default Templates, select **Fundraising Business Account Relations** or **Fundraising Person Account Relations**.
    
    You can create only one graph at a time. To create both graphs, repeat these steps.
4. Click **Create Graph**.
5. For Label, enter a name that describes the graph, and click the Developer Name field to auto-populate it.
6. Save your work