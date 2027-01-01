---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b1a58351ee89dff0076ad2be1e075c1b1e73daae8468795144a2895f134dbfe
title: Assign Permission Set to External Credential Principal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_assign_permission_set_to_external_credential_principal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_assign_permission_set_to_external_credential_principal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dce982d86c62a5e7244f1d3f0a0838672924360966b62ceff6295054357931f1
description: You must assign a permission set to the external credential principal that you created to the user responsible for using the Agentforce features.
products:
  - Communications
release: "264"
---
# Assign Permission Set to External Credential Principal

You must assign a permission set to the external credential principal that you created to the user responsible for using the Agentforce features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25276e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25276e69 ">To assign a permission set to external credential principal:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25276e69 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets and select it.
2. Select the permission set that you want to update.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note You can also create a permission set by extending an existing permission set.
3. Open External Credential Principal Access, and click **Edit**.
4. From the list of available principals, move the external credential principal that you created to the Enabled column.
5. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note Make sure that this permission set is assigned to the user.