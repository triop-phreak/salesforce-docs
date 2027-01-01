---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0e212f211d27a65990d30ae22cf74155bd41688432a3cae18f91c61ebd3b66e
title: Grant Access to Equifax External Credential Principal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_grant_access_to_external_credential_principal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_grant_access_to_external_credential_principal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffffbec4e389e799b195989dae5a8d91d73f109e17a991dc03cf1f58d25ed8aa
description: Create a permission set to give your users access to the equifax external credential principal.
products:
  - Financial Services
release: "264"
---
# Grant Access to Equifax External Credential Principal

Create a permission set to give your users access to the equifax external credential principal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d340977e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d340977e72 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d340977e72 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d340977e72 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d340977e72 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select Permission Sets.
2. Click **New**.
3. Enter your permission set information such as label and API name.
4. Add the required permissions and settings to the permission set.
5. Add the **StandardEquifaxOneViewUS** external credential principal to the permission set.
6. Save your changes.