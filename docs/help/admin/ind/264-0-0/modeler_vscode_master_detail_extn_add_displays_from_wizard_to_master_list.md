---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22130943845cb2d90e73b2c706f918fdc59ee1744fa8629bc041b05a62d42956
title: Add Display Record Created with the Wizard to the Master List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_master_detail_extn_add_displays_from_wizard_to_master_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_master_detail_extn_add_displays_from_wizard_to_master_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6275591d01012310ab8c027ffdd6dae2bba68a944fa160f63dc5b5d903b617d1
description: After you create display records with the wizard, use Visual Studio Code based Modeler to add and append the new display records to the parent list of displays. We do this by adding and configuring the myAddItem method.
products:
  - Consumer Goods
release: "264"
---
# Add Display Record Created with the Wizard to the Master List

After you create display records with the wizard, use Visual Studio Code based Modeler to add and append the new display records to the parent list of displays. We do this by adding and configuring the myAddItem method.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75947e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75947e60 ">To configure methods in VS Code Modeler</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75947e60 ">Customizer, Developer</td>

          </tr>
        </tbody>
      </table>

1. To create the `myAddItem` method, open the VS Code terminal, run the `sf mdl add` command and enter these details.
    
    ```
    ? Select the resource you want to add. businesslogic
    ? Specify a name for the businesslogic: AddItem
    ? Select the module to which businesslogic 'AddItem' should be added. MyDisplay
    ? Select a suitable option for businesslogic 'AddItem'. method
    ? Select the reference object to which you want to add the businesslogic method. LoMyDisplay
    ? Do you really want to create the businesslogic 'AddItem'? Yes
    Successfully created businesslogic 'AddItem'.
    ```
    
    The CLI creates the LoMyDisplays.MyAddItem.bl.js contract and adds a reference to this method in `listObject` in the LoMyDisplays.listobject.xml contract.
2. In LoMyDisplays.MyAddItem.bl.js, add this code.
    
    ```
    let iconId='Shelf_Lime';
    if (Utils.isTrue(newDisplayDetail.getCompetitorDisplay())) iconId='Shelf_Dark_Orange';
    var liMyNewDisplay ={
    pKey: newDisplayDetail.getPKey(),
    name: newDisplayDetail.getName(),
    description: newDisplayDetail.getDescription(),
    competitorDisplay: newDisplayDetail.getCompetitorDisplay(),
    iconId: iconId,
    }
    me.addListItems([liMyNewDisplay]);
    me.setCurrentByPKey(liMyNewDisplay.getPKey());
    ```
3. Save your changes.
4. To check for validation errors, build the contracts by running this command: `sf modeler workspace build`