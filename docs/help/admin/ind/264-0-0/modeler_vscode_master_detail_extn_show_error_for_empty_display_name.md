---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed47afed950184ce4065482a476f475a000516579cbef958d60cc187a275feaa
title: Show Error for Empty Display Name Value
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_master_detail_extn_show_error_for_empty_display_name.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_master_detail_extn_show_error_for_empty_display_name.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2b65ea954763260ae2215e9ce1b30c93b1529dfdb9d62c227ebb19eb4a2b14d
description: Use Visual Studio Code based Modeler to add a validation in the offline mobile app to check that the display name field isn’t empty.
products:
  - Consumer Goods
release: "264"
---
# Show Error for Empty Display Name Value

Use Visual Studio Code based Modeler to add a validation in the offline mobile app to check that the display name field isn’t empty.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27096e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27096e60 ">To add validation check in VS Code Modeler</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27096e60 ">Customizer, Developer</td>

          </tr>
        </tbody>
      </table>

1. To manually create a `ValidationMessages` contract for BoMyDisplay.businessobject.xml, in VS Code Modeler, right-click the BoMyDisplay folder at $workspace/src/MyDisplay/Bo, and click **New File**.
    1. Name the file MyBoMyDisplayMessages.validationmessages.xml.
    2. Add this snippet to the `ValidationMessages` contract.
        
        This sample code snippet creates a set of validation messages for the BoMyDisplay business object. The code includes the DisplayNameEmpty validation message that prompts the user to enter a value if the name is empty.
        
        ```
        <ValidationMessages name="MyBoMyDisplayMessages" businessObject="BoMyDisplay" schemaVersion="0.0.0.5">
          <ValidationMessage name="DisplayNameEmpty" defaultMessage="Please enter a name." comment="validates entered work times" />
        </ValidationMessages>
        ```
    3. Save your changes.
2. To add a validation method to the `BoMyDisplay` business object, open the VS Code terminal, run `sf mdl add`, and enter these details.
    
    ```
    ?Select the resource you want to add. businesslogic
    ?Specify a name for the businesslogic: ValidateNameEmpty
    ?Select the module to which businesslogic 'ValidateNameEmpty' should be added. MyDisplay
    ?Select a suitable option for businesslogic 'ValidateNameEmpty'. method
    ?Select the reference object to which you want to add the businesslogic method. BoMyDisplay
    ```
    
    The CLI creates the BoMyDisplay.MyValidateNameEmpty.bl.js method and adds a reference to this method in the list object of the BoMyDisplay.businessobject.xml contract.
3. In BoMyDisplay.MyValidateNameEmpty.bl.js, add a parameter called `messageCollector` to the method.
    
    ```
    * @param {messageCollector} messageCollector
      */
    function myValidateNameEmpty(messageCollector){
        var me = this;
    ```
4. In BoMyDisplay.MyValidateNameEmpty.bl.js, add this code.
    
    ```
    var newError;
    if(Utils.isEmptyString(me.getName())){
      newError = {"level": "error",
                  "objectClass": "BoMyDisplay",
                  "messageID": "DisplayNameEmpty"};
      messageCollector.add(newError);
    }
    ```
5. To specify the method as validation method, in BoMyDisplay.businessobject.xml, move the method to the validations section of the contract.
    
    ```
    <Validations>
      <Validation name="myValidateNameEmpty"/>
    </Validations>
    ```
6. Refresh locales to populate the validation message. To make the new message available in the locale file the locale file has to be refreshed.
    
    1. Build the contracts by running this command. `sf modeler workspace build`.
    2. Run the command: `sf modeler workspace refreshLocales`
    3. Save your changes.
    
    The framework collects the label snippets from the different contracts and refreshes the locale file.
7. To verify that that validation is executed in the process:
    1. Refresh the simulator app in the browser.
    2. In the Display master-detail page, clear the value of the name field for any one of the display records.
    3. Click another row in the master list to trigger a save action. A warning appears as shown here.
        
        ![This offline mobile app screen capture shows the error message when the name field is empty on the master detail page of Displays.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/modeler_vscode_custom_master_detail_extn_empty_name_validation.png)