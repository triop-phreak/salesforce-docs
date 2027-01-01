---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a539c34e659ed0141c8ff431426e79994aa302824e397e0b38fad6a33fa80f3
title: Adjust Sharing Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_adjust_sharing_settings_27675.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_adjust_sharing_settings_27675.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d2c8cd474f461a1583b40ea0b9419f52cd23058b713ca8259cdbabc6ef8a101
description: Sharing settings for almost all objects can be configured for your organization's needs. After configuring organization-wide defaults, you can grant people access to records they do not own through role hierarchies and other sharing rules.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Adjust Sharing Settings

Sharing settings for almost all objects can be configured for your organization's needs. After configuring organization-wide defaults, you can grant people access to records they do not own through role hierarchies and other sharing rules.

You must grant access to Party object records through role hierarchies and sharing rules.

The following is a list of some Vlocity objects and their out of the box visibility:

- Claim is visible on Claim records.
- Household is visible on the Household tab.
- Policy is visible on Account records, the Policy tab, and the Policy Explorer. Policy always inherits account visibility. If you set up account teams, everyone on the team can see the related policies.

To adjust Party-specific objects to allow access:

1. From Setup, in the **Quick Find** box, enter Sharing Settings.
2. Click **Sharing Settings**.
3. Next to Organization Wide Defaults, click **Edit**.
4. Vlocity objects that require specific access include:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177708e80">
                  <p style="margin-bottom:0;">Object</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177708e85">
                  <p style="margin-bottom:0;">Access</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d177708e90">
                  <p style="margin-bottom:0;">Required To</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d177708e80 ">
                  <p style="margin-bottom:0;">Party</p>
                </td>
                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d177708e85 ">
                  <p>Public</p>
                  <p style="margin-bottom:0;">Read/Write</p>
                </td>
                <td data-label="Required To" class="slds-cell-wrap" style="vertical-align:top;" headers="d177708e90 ">
                  <p style="margin-bottom:0;">Automatically create parties and view the Relationship
                    Graph.</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d177708e80 ">
                  <p style="margin-bottom:0;">Party Merge Request</p>
                </td>
                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d177708e85 ">
                  <p>Public</p>
                  <p style="margin-bottom:0;">Read/Write</p>
                </td>
                <td data-label="Required To" class="slds-cell-wrap" style="vertical-align:top;" headers="d177708e90 ">
                  <p style="margin-bottom:0;">Merge parties when merging accounts or contacts.</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d177708e80 ">
                  <p style="margin-bottom:0;">Party Relationships</p>
                </td>
                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d177708e85 ">
                  <p>Public</p>
                  <p style="margin-bottom:0;">Read/Write</p>
                </td>
                <td data-label="Required To" class="slds-cell-wrap" style="vertical-align:top;" headers="d177708e90 ">
                  <p style="margin-bottom:0;">View the Relationship Graph.</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d177708e80 ">
                  <p style="margin-bottom:0;">Party Relationship Types</p>
                </td>
                <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d177708e85 ">
                  <p>Public</p>
                  <p style="margin-bottom:0;">Read/Write</p>
                </td>
                <td data-label="Required To" class="slds-cell-wrap" style="vertical-align:top;" headers="d177708e90 ">
                  <p style="margin-bottom:0;">View the list of policies and claims for an account or
                    contact.</p>
                </td>
              </tr>
            </tbody>
          </table>
5. After making changes, click **Save**.