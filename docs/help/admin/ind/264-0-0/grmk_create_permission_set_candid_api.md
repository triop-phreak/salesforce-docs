---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 473914497fdb4c0d0751c6321bf9f734f7b3ff714b13169522f1536f76181a0b
title: Create a Permission Set for Candid API Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_create_permission_set_candid_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_create_permission_set_candid_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f5c728cbe558dbf7f392c24e664e0825d066cddb066d5450805117377191c65
description: Create a permission set that grants users access to the Candid Charity Check external credential, and then assign it to the users who call the API.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Create a Permission Set for Candid API Access

Create a permission set that grants users access to the Candid Charity Check external credential, and then assign it to the users who call the API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13835e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13835e67 ">To create a permission set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13835e67 ">Grantmaking Manager permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, find and select **Permission Sets**.
2. Click **New**.
3. Set these fields.
    1. Label: Use Candid APIs
    2. Name: Use\_Candid\_APIs
4. Save your changes.
5. Click **External Credential Principal Access**.
6. Click **Edit**.
7. Select **Candid\_Charity\_Check - Primary Key** and **Candid\_Charity\_Check - Secondary Key**.
8. Save your changes.
9. Assign the **Use Candid APIs** permission set to the users who need access to the Candid API.