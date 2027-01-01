---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cfe7c8d2b29f243dece038e016e322be757ae7dee1c9047a74fef329d3f89410
title: Assess Member Tier by Using Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/tier_assessment_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.tier_assessment_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bdf776d8119829bd94210073ce1739b15ccaaa90511dd690f4ca02e895c843b2
description: Configure a flow to assess and upgrade the tier of members. Use Data Processing Engine to find the members who are eligible for a tier upgrade and a decision table to choose the tier that an eligible member can be upgraded to.
products:
  - Loyalty Management
release: "264"
---
# Assess Member Tier by Using Flows

Configure a flow to assess and upgrade the tier of members. Use Data Processing Engine to find the members who are eligible for a tier upgrade and a decision table to choose the tier that an eligible member can be upgraded to.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23221e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23221e72 ">To create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23221e72 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23221e72 ">To create a Data Processing Engine definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23221e72 ">
              <ul>
                <li>Customize Application</li>

                <li>Modify All Data</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23221e72 ">To create a decision table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23221e72 ">System Administrator profile</td>

          </tr>
        </tbody>
      </table>

1. Find the members who are eligible for a tier upgrade.
    1. Create a custom object that stores the details of the members who are eligible for a tier upgrade, including their current tier and qualifying points balance.
    2. Create a Data Processing Engine definition to select the members who are eligible for a tier upgrade and to add records of the eligible members in the custom object.
        
        The definition assesses only the members whose qualifying points balance has changed since the definition’s last run.
2. Create a custom object to store the tier assignment rules that determine the qualifying points balance range for each tier.
3. Create a standard type decision table using the tier assessment rules custom object as source to decide which tier members are eligble for based on their qualifying point balance.
4. Create a flow that:
    
    - Runs the Data Processing Engine definition to find the members who are eligible for a tier upgrade.
    - Run the decision table rules to find the tier that the eligible members are to be assigned to.
    - Uses the Get Tier action to get the current tiers of the members.
    - Checks whether a member’s current tier is lower than the member’s eligible tier.
    - Upgrades the tier of members whose current tier is lower than their eligible tier.
    - (Optional) Assigns tier benefits to members based on their upgraded tier.
    
    If you have Loyalty Management - Growth or Loyalty Management - Advanced license enabled, you can also run the benefit actions that are associated with the tier benefits assigned to members.
5. Run the tier upgrade flow.
    1. Create a Batch Management job to run the tier upgrade flow.
    2. Create a scheduled flow to run the batch job.