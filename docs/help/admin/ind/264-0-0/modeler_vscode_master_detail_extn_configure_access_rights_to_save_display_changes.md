---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 704740d4db1621b0e6257446d2a7dfbe2574fd9380a7d41fc4c7f90019e985c0
title: Configure Access Rights to Save Display Record Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_master_detail_extn_configure_access_rights_to_save_display_changes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_master_detail_extn_configure_access_rights_to_save_display_changes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef262cd85fc39743ed61570c64153aa18f66a633cde13adde5e8504955977ca8
description: When a sales rep saves a modified display record, to ensure that the changes made to the Display object are persisted and updated in the database, in Visual Studio Code based Modeler, mark the Display object as dirty and define the edit and access rights of the Display object.
products:
  - Consumer Goods
release: "264"
---
# Configure Access Rights to Save Display Record Changes

When a sales rep saves a modified display record, to ensure that the changes made to the Display object are persisted and updated in the database, in Visual Studio Code based Modeler, mark the Display object as dirty and define the edit and access rights of the Display object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d60881e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60881e60 ">To define access rights for saving display records in VS Code Modeler</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60881e60 ">Customizer, Developer</td>

          </tr>
        </tbody>
      </table>

1. In Visual Studio (VS) Code based Modeler, add this snippet to the customization area of the method in BoMyDisplay.AfterCreateAsync.bl.js.
    
    ```
    me.setObjectStatus(STATE.NEW | STATE.DIRTY);
    me.mySetEARights();
    ```
2. Save your changes.
3. To synchronize the Type attribute and make it available in the CG Cloud offline mobile app, add **Type** to the Mobility relevant field set.
4. To check for validation errors, build the contracts by running this command: `sf modeler workspace build`