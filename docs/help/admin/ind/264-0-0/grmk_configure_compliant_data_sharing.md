---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8aad9f540625358b94a664a57b27b191e2df885a12a5aeb5c62e9370fd332b8b
title: Securely Share Grantmaking Records in CRM or Experience Cloud Using Compliant Data Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_configure_compliant_data_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_configure_compliant_data_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c12351e3d6dc732da9108baa7ee1f79f996df33e9b4eb17e2c8d86e27dcd232d
description: Use Compliant Data Sharing so admins and grant managers control and monitor what data gets shared in Experience Cloud and CRM without writing complex code.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Securely Share Grantmaking Records in CRM or Experience Cloud Using Compliant Data Sharing

Use Compliant Data Sharing so admins and grant managers control and monitor what data gets shared in Experience Cloud and CRM without writing complex code.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10722e68">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10722e68 ">To configure Grantmaking:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10722e68 ">Grantmaking Manager permission set</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10722e68 ">To configure Compliant Data Sharing:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10722e68 ">Configure Compliant Data Sharing system permission</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10722e68 ">To share records using Compliant Data Sharing:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10722e68 ">
            <p>Use Compliant Data Sharing system permission</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Be the owner of the
              record OR have edit access on the record through Compliant Data Sharing</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10722e68 ">To have a record shared with you using Compliant Data Sharing:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10722e68 ">Use Compliant Data Sharing system permission</td>

        </tr>
      </tbody>
    </table>

To let CRM and Experience Cloud users share Grantmaking records, turn on and configure Compliant Data Sharing for the objects that you want to use. See the Grantmaking objects that are available for Compliant Data Sharing in Setup where you turn on the feature. Review the Compliant Data Sharing documentation for steps to use the feature in CRM and Experience Cloud.

Use Compliant Data Sharing in Grantmaking so that:

- Grantseekers can add collaborators in Experience Cloud to help complete grant applications.
- Grant managers can add specific applicants in Experience Cloud for private funding opportunities.
- Grant managers can add grantees as collaborators to manage funding awards.
- In orgs with strict sharing policies, admins and grant managers can internally share records in Salesforce CRM.

#### See Also

- [Compliant Data Sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds.htm&type=5&language=en_US)