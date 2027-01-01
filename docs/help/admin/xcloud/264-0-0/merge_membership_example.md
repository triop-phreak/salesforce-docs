---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e8c1e059b2e75ac228dd1102256537df9735e16dd636257fa8d75b4841f8f0f
title: Set Up a Quick Action to Merge Memberships By Using a Template Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/merge_membership_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.merge_membership_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92c1365207f9f69279626ba9f0c782a373a23d8a1de5eebbdf3962e660aec385
description: The Merge Loyalty Program Membership screen flow automates the process of merging memberships and assigning eligible benefits to the target membership. To enable customer service representatives to merge memberships easily, add the flow to Loyalty Program Member records as a quick action.
products:
  - Loyalty Management
release: "264"
---
# Set Up a Quick Action to Merge Memberships By Using a Template Flow

The Merge Loyalty Program Membership screen flow automates the process of merging memberships and assigning eligible benefits to the target membership. To enable customer service representatives to merge memberships easily, add the flow to Loyalty Program Member records as a quick action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

## How the Merge Loyalty Program Membership Screen Flow Works

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8958e75">Element Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8958e78">What It Does</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8958e75 ">Get Source Loyalty Program Member</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8958e78 ">Gets the details of the Loyalty Program Member record that the flow is
              triggered from. Source membership is the membership that gets merged with the target
              membership. The status of the source membership changes to Merged when the merge is
              complete.</td>

          </tr>
          <tr class="">
            <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8958e75 ">Collect Merge Details</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8958e78 ">
              <p>Collects the target membership that the source membership is to be merged with.
                The selected target membership remains active after the merge.</p>
              <p>The element also
                allows users to select:</p>
              <ul>
                <li>Whether the vouchers of the source membership are to be transferred to the
                  target membership.</li>
                <li>Whether to assign the higher current tier between the source and target
                  memberships to the target membership.</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8958e75 ">Merge Loyalty Program Memberships</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8958e78 ">Merges the loyalty program memberships based on the values selected in the
              Collect Merge Details element.</td>

          </tr>
          <tr class="">
            <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8958e75 ">Assign Member Benefits</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8958e78 ">Assigns the target membership the tier benefits that the member is eligible
              for, based on the current tier.</td>

          </tr>
          <tr class="">
            <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d8958e75 ">Complete Member Benefit Actions</td>

            <td data-label="What It Does" class="slds-cell-wrap" style="vertical-align:top;" headers="d8958e78 ">Processes any benefit actions that are associated with the tier benefits that
              the Assign Member Benefits element assigns to the member.</td>

          </tr>
        </tbody>
      </table>

The screen flow shows a success message after the memberships have merged and shows an error message if the flow fails at any element.

## Add the Flow as a Quick Action on Loyalty Program Member Records

The Merge Loyalty Program Membership screen flow is a template flow. The flow is active in your company. You can add the flow as an action on the Loyalty Program Member object and then add the action to the Loyalty Program Member page layout as a quick action from Object Manager.

After the flow is added as a quick action on Loyalty Program Member records, customer service representatives can use the action to merge memberships with ease. To merge memberships, the customer service representative can use the quick action on the source membership record that’s to be merged with a target membership. The source membership is the one that is moved to the Merged status after the two memberships are merged.

The customer service representative can click the quick action, select the target membership, and merge the memberships. After the memberships are merged, the customer service representative is notified by the flow. If the flow isn’t able to merge the memberships, the flow notifies the representative about the failure.

## Customize the Flow

Admins can make a copy of the Merge Loyalty Program Membership screen flow and customize it based on their requirements. The admins can then add the customized flow on Loyalty Program Member records.