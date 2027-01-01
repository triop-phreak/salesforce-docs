---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c8f1a3b5092bbd6d65ed814beff573aad8e50cfc188a508ca78aab619fdb63a
title: Customize Lightning Pages to View Compliance Check Information
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_customize_page_check_compliance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_customize_page_check_compliance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8db045e1ae23fd413885b30756b1454d9ce8249c14b6d3902e8f5e06a7b2e32e
description: To show the outbound call compliance details for the borrowers associated with the collection plan, add the CallComplianceDetailsForBorrowers component to the collection plan record page.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Customize Lightning Pages to View Compliance Check Information

To show the outbound call compliance details for the borrowers associated with the collection plan, add the CallComplianceDetailsForBorrowers component to the collection plan record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3621e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3621e68 ">To customize a Lightning record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3621e68 ">
              <p>Collections and Recovery Admin permission set</p>
              <p>AND</p>
              <p>Modify All Data permission</p>
              <p>AND</p>
              <p>Customize Application permission</p>
              <p>AND</p>
              <p>OmniStudio Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">FSC Sales permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

The CallComplianceDetailsForBorrowers component shows a list of all borrowers with phone numbers and enables collection specialists to check the call compliance for each borrower. The component also shows the status of call compliance.

1. From the App Launcher, find and select **Collections**.
2. Click **Collection Plans**, and open a collection plan record details page.
3. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-collections-264-0-0-production-enus/c873fa26-14f1-4013-9662-5777288f330f/collections/images/collections_setup_icon.png), and then select **Edit Page**.
4. Drag the Flexcard component from the Components panel to the Lightning page canvas location where you want to position the component on the record page.
5. In the Properties pane, select the **CallComplianceDetailsForBorrowers** Flexcard.
6. Save your changes.