---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e97fa5f667f075acd49b87dffc2e0b6870b52f31ccdf93150802ef8b8e75bdfa
title: Set Edit Restrictions to Competitor Displays
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_master_detail_extn_set_edit_rights_competitor_displays.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_master_detail_extn_set_edit_rights_competitor_displays.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f60eeb0c850b91ed9d2bdfd23f175ddaa87669537cd9d795e800159355f0d35
description: You can set the Competitor Display control as read-only on the mobile app if you don’t want the sales reps to modify the competitor flag setting in display records. Add a SetEARights method to the Display business object and call it in the afterLoadAsync method.
products:
  - Consumer Goods
release: "264"
---
# Set Edit Restrictions to Competitor Displays

You can set the Competitor Display control as read-only on the mobile app if you don’t want the sales reps to modify the competitor flag setting in display records. Add a SetEARights method to the Display business object and call it in the afterLoadAsync method.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33690e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33690e60 ">To configure a detail page</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33690e60 ">Customizer, Developer</td>

          </tr>
        </tbody>
      </table>

Manage edit and visibility rights for objects and their properties in business logic with Access Control Language (ACL). In business logic, you can set or remove these rights for all objects or only for specific objects or properties. To add or remove rights, use these methods:

- `acl.addRight(AclObjectType, ElementName, AclPermission)`
- `acl.removeRight(AclObjectType, ElementName, AclPermission)`

The parameters for the methods are:

- `type`: Use `AclObjectType.OBJECT` for BO, LO, LU, and LI objects. Use `AclObjectType.PROPERTY` for simple properties or nested objects.
- `elementName`: The name of the simple property or object.
- `permission`: Choose from `AclPermission.EDIT`, `AclPermission.VISIBLE`, or `AclPermission.ALL.`

1. To disable the competitor display control:
    1. In Visual Studio Code terminal, to add a mySetEARights method to the Display module, run `sf mdl add`, and enter these details.
        
        ```
        ? Select the resource you want to add. businesslogic
        ? Specify a name for the businesslogic: SetEARights
        ? Select the module to which businesslogic 'SetEARights' should be added. MyDisplay
        ? Select a suitable option for businesslogic 'SetEARights'. method
        ? Select the reference object to which you want to add the businesslogic method. BoMyDisplay
        ? Do you really want to create the businesslogic 'SetEARights'? Yes
        Successfully created businesslogic 'SetEARights'.
        ```
        
        The CLI creates the BoMyDisplay.MySetEARights.bl.js contract and adds a reference to the new method in the BoMyDisplay.businessobject.xml contract.
    2. Add this snippet to BoMyDisplay.MySetEARights.bl.js:
        
        ```
        var acl = me.getACL(); acl.removeRight(AclObjectType.PROPERTY, "competitorDisplay", AclPermission.EDIT); 
        ```
    3. Save your changes.
    4. To test the changes, build the contracts by running this command. `sf modeler workspace build`.
    5. Restart the simulator app and verify the changes.
        
        ![The image shows the disabled Competitor Display toggle disabled for on the offline mobile app UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/custom_master_detail_extn_disable_competitor_display_control.png)
2. To set competitor display records entirely to read-only, disable the display object:
    
    1. Add this snippet to BoMyDisplay.MySetEARights.bl.js:
        
        ```
        if (Utils.isTrue(me.getCompetitorDisplay())) {
          acl.setAce({
            "objectType" : AclObjectType.OBJECT,
            "objectName" : "BoMyDisplay",
            "rights" : AclPermission.EDIT,
            "grant" : false
          });
        }
        ```
    2. Restart the simulator app and verify that the competitor display item is read-only.
    3. Save your changes.
    4. To test the changes, build the contracts by running this command: `sf modeler workspace build`
    5. Restart the simulator app and verify the changes.
    
    ![The image shows the Competitor Display toggle in uneditable state on the offline mobile app UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/custom_master_detail_extn_disable_display_object.png)