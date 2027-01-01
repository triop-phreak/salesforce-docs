---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9d9f88f2f77da01615e3ed232926f33bdb84b2f16740f90f3f84cc6239a6e7f
title: Associate an Asset with its Related Contacts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_asset_contact_participant.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_asset_contact_participant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e18416df5ec5ab11604b6faa6fbaa4ac65ac40b0a2744e8d88ce179f5085c12b
description: Create Asset Contact Participant records to track all the contact associated with an asset in the asset’s lifecycle. For example, associate an asset with the technician who repaired it, with the finance manager who facilitated its sale, and with the sales executive who sold it. An asset can have multiple contact participants.
products:
  - Manufacturing
release: "264"
---
# Associate an Asset with its Related Contacts

Create Asset Contact Participant records to track all the contact associated with an asset in the asset’s lifecycle. For example, associate an asset with the technician who repaired it, with the finance manager who facilitated its sale, and with the sales executive who sold it. An asset can have multiple contact participants.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100394e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100394e69 ">To view Asset Contact Participant records</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100394e69 ">
              <p>Read on Asset Contact Participants, Assets, and Contacts</p>
              <p style="margin-bottom:0;">AND Manage Warranty Claims user permission (included in the Claims Management
                Foundation permission set) OR Use Manufacturing Service Console user permission
                (included in the Service Console for Manufacturing permission set)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100394e69 ">To create Asset Contact Participant records</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100394e69 ">
              <p>Create on Asset Contact Participants</p>
              <p>AND Read on Assets and Contacts</p>
              <p style="margin-bottom:0;">AND Manage Warranty Claims user permission (included in the Claims Management
                Foundation permission set) OR Use Manufacturing Service Console user permission
                (included in the Service Console for Manufacturing permission set)</p>
            </td>

          </tr>
        </tbody>
      </table>

The admin can add picklist values for the Stakeholder Role field on the Asset Contact Participant object in Object Manager.

1. From the App Launcher, find and select **Asset Contact Participants**.
2. Click **New**.
3. Enter a name for the participant.
4. Search for and select the contact to be linked with the asset.
5. For Stakeholder Role, select the role of the contact linked with the asset, such as technician, owner, or finance manager.
6. Search for and select an asset.
7. Select **Active**.
8. Select a start date and effective end date for the association between the asset and the account.
9. For Usage Type, select **Manufacturing**.
10. Save your changes.

Use an Actionable Relationship Center graph to visualize the related stakeholders.