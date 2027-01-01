---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a1f0352293c243ea07cf11305b3ff1f967cbb4cf72511421005562fd23bffe4
title: Set Up the Salesforce Flows for Application Action Item
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_appliaction_action_item_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_appliaction_action_item_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b3c487d18995d7b225b90cdb04090a8ac56c710e9a0d5fc556e6e62e5d3a9c4
description: The Assign Application Action Item, Get Username, and Review Offer flows are active by default. Clone and activate the Evaluate Review Offer Action Item flow.
products:
  - Financial Services
release: "264"
---
# Set Up the Salesforce Flows for Application Action Item

The Assign Application Action Item, Get Username, and Review Offer flows are active by default. Clone and activate the Evaluate Review Offer Action Item flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41441e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41441e69 ">To set up Digital Origination for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41441e69 ">
              <p style="margin-bottom:0;">Digital Lending permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41441e69 ">To configure Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41441e69 ">Configure Compliant Data Sharing</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41441e69 ">To run Compliant Data Sharing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41441e69 ">Use Compliant Data Sharing</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41441e69 ">To run Salesforce Flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41441e69 ">Run Flows General User Permission</td>

          </tr>
        </tbody>
      </table>

1. In Setup, in the Quick Find box, enter Process Automation, and then select **Flows**.
2. Click **New Flow**.
3. Select **Use a Template**, and click **Next**.
4. In Search All Templates, enter Digital Lending: Evaluate Review Offer Action Item, and then select **Digital Lending: Evaluate Review Offer Action Item**.
5. Click **Create**.
6. Save your changes and enter a unique orchestration label,
    
    such as Digital Lending: Evaluate Review Offer Action Item Clone.
7. Enter a unique orchestration API name,
    
    such as Digital\_Lending\_Evaluate\_Review\_Offer\_Action\_Item\_Clone.
8. Save and activate the flow.