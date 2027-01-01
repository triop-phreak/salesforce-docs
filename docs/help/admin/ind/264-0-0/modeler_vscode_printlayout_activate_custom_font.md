---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0910358b839d1594ea9613d1bb8e79a468b76bd3e0f7512e4b0b626741f243f1
title: Activate Custom Font
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_printlayout_activate_custom_font.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_printlayout_activate_custom_font.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee2548961802652706ec72e6cc3eb91ddf573de35c10837af1b4d0c6b7eba020
description: The setup of a custom font depends on your project requirement or usecase. This sample implementation uses a custom businesslogic method (setPrintFont) that is configured in a business object (BoUSer) to determine the custom font to use through the Facade.setPrintFont API.
products:
  - Consumer Goods
release: "264"
---
# Activate Custom Font

The setup of a custom font depends on your project requirement or usecase. This sample implementation uses a custom businesslogic method (`setPrintFont`) that is configured in a business object (`BoUSer`) to determine the custom font to use through the `Facade.setPrintFont` API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55535e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55535e72 ">To activate a custom font:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55535e72 ">Customizer, Admin</td>

          </tr>
        </tbody>
      </table>

1. In your project in VS Code based Modeler, add a business logic method to the BoUser module by using the `sf modeler workspace add` command. For example:
    
    ```
    ? Select the resource you want to add. businesslogic
    ? Specify a name for the businesslogic: SetPrintFont
    ? Select the module to which businesslogic 'SetPrintFont' should be added. User
    ? Select a suitable option for businesslogic 'SetPrintFont'. method
    ? Select the reference object to which you want to add the businesslogic method.BoUser
    ? Do you really want to create the businesslogic 'SetPrintFont'? Yes
    Successfully created businesslogic 'BoUser.MySetPrintFont'. */Users/abc/modeler_abc/src/User/BO/BoUser/Mv1/BoUser.MySetPrintFont.bl.js
    * /Users/abc/modeler_abc/src/User/BO/BoUser/BoUser.businessobject.xml
    ```
2. Define the `SetPrintFont` function in the method file. Here’s a sample configuration of BoUser.MySetPrintFont.bl.js.
    
    ```
    function mySetPrintFont() {
        var me = this;
    
        //set custom printfont, e.g. based on user locale/sales org / etc.
        var printFont = 'MyPrintFont_Korean';
        if (Utils.isDefined(printFont)) {
           Facade.setPrintFont(printFont);
        }
    }
    ```
3. Save your changes.
4. To invoke the `MySetPrintFont` business logic function, add an action in Application\_StartProcess.processflow.xml at $workspace/src/Application/PR/Application\_Start, and then integrate the action to transition to the `SetPrintFont` function in the existing process action flow. For example:
    
    ```
    <Action name="PostSfLogin" actionType="LOGIC" call="ApplicationContext::User.login">
          <TransitionTo action="SetPrintFont"  /> <!-- previously: LoadSfUserFavorites -->
    </Action> 
    <Action actionType="LOGIC" name="SetPrintFont" call="ApplicationContext::User.mySetPrintFont"> <!- Facade.setPrintFont-->
          <TransitionTo action="LoadSfUserFavorites" />
    </Action>
    <Action name="LoadSfUserFavorites" actionType="LOGIC" call="Facade. loadAdvancedSearchFavoritesAsync"›
          <TransitionTo action="LoadLuSalesOrg" />
    </Action>
    ```
5. Save your changes.
6. Build the contracts by using this command: `sf modeler workspace build`.
7. To test your changes in the simulator app, start the server by using this command: `sf modeler workspace server start`.
8. To verify that the PDF report appears in the configured custom font, generate a print preview of an order in the simulator app.
9. If you’re satisfied with the preview, deploy the custom print fonts to CG Cloud offline mobile app on sales reps’ devices. To generate the deployment package, run: `sf modeler workspace package`.

#### See Also

- [Upload a Deployment Package](https://help.salesforce.com/s/articleView?id=ind.se_upload_deployment_package.htm&type=5&language=en_US)