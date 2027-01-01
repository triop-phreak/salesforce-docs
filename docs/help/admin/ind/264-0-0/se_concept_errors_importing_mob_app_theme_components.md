---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3bd165aec9572e3d21e0187ab813fd7b24b33bc97444b9d529547e62ac512cd
title: Common Errors While Importing Mobile App Theme Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_concept_errors_importing_mob_app_theme_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_concept_errors_importing_mob_app_theme_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb4e3ee121565a1a7679fc9820d61ae1c652f506c1316e92173fac897ad37832
description: Lists common mobile app theme component file import errors and how to resolve them.
products:
  - Consumer Goods
release: "264"
---
# Common Errors While Importing Mobile App Theme Components

Lists common mobile app theme component file import errors and how to resolve them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
                <strong>Unlimited</strong> editions with Consumer Goods
                Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
                licenses.
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3552e70">Error</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3552e73">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3552e76">Resolution</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d3552e70 ">Component Name must be unique.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3552e73 ">A component with the same name exists in the mobile app theme.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3552e76 ">If you want to overwrite the component, select the <strong class="uicontrol">Overwrite existing
                component</strong> checkbox in the Import Component window. Otherwise, rename
              the file.</td>

          </tr>
          <tr class="">
            <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d3552e70 ">Duplicate component settings for a theme aren’t allowed. Component:&lt;Component
              Name&gt;Setting:&lt;SettingName&gt;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3552e73 ">A component setting in the theme component file has duplicate entries.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3552e76 ">Ensure that a setting has only one entry in the theme component file.</td>

          </tr>
          <tr class="">
            <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d3552e70 ">Can’t find the header in the import file.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3552e73 ">The first line in the theme component file is missing.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3552e76 ">Ensure that the file contains this content in the first line:
              Object=Sync_Mobile_App_Theme__c</td>

          </tr>
          <tr class="">
            <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d3552e70 ">Unsupported import object specified in the import file.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3552e73 ">The Sync_Mobile_App_Theme__c object name is incorrect in the theme component
              file.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3552e76 ">
              <p>Enter the correct object name. Only 3 objects are allowed for import in the file:</p>
              <ul>
                <li>Sync_Mobile_App_Theme__c</li>
                <li>Sync_Mobile_App_Component__c </li>
                <li>Sync_Mobile_App_Macro__c </li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d3552e70 ">Unsupported import component specified in the import file.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3552e73 ">Data records associated with a component aren’t defined in the theme component
              file. For example, the component is defined in the theme component file as: Object=
              Sync_Mobile_App_Theme__c Name, Color,Description,Property Name,Property Type</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3552e76 ">Update the theme component file with data records associated with a
              component.</td>

          </tr>
          <tr class="">
            <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d3552e70 ">Component Setting information is incomplete or invalid.</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3552e73 ">A component setting value is missing or is invalid in the theme component file.
              For example, in this file, the color value is missing: Object=Sync_Mobile_App_Theme__c
              Name, Color,Description,Property Name,Property Type Dropdown, Sets the background
              color of the rectangle around the currently selected element,
              selectedItemBackgroundColor,Color</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3552e76 ">Update the theme component file with the missing component value setting:
              Object=Sync_Mobile_App_Theme__c Name,Color,Description,Property Name,Property Type
              List,#Color1#,"Sets the font color of data that uses this list item layout type when
              the item is selected,itemIdentifierSmallSelectedFontColor,Color</td>

          </tr>
          <tr class="">
            <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d3552e70 ">Import file must only contain settings for a single component! Found
              "&lt;ComponentName&gt;" and ""</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3552e73 ">The component name is missing in the theme component file for specific settings.
              For example, in this file, the component name, Dropdown, isn’t specified:
              Object=Mobile_App_Theme_Component_Settings__c Name, Color,Description,Property
              Name,Property Type,Sets#White# the background color of the rectangle around the
              currently selected element.,selectedItemBackgroundColor, Color</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3552e76 ">Add the component name in the theme component file:
              Object=Mobile_App_Theme_Component_Settings__c Name, Color,Description,Property
              Name,Property Type Dropdown,”rbga(1,1,1)” ,Sets#White# the background color of the
              rectangle around the currently selected element.,selectedItemBackgroundColor,
              Color</td>

          </tr>
          <tr class="">
            <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d3552e70 ">The following Component Settings are using undefined Macros:
              Component:&lt;ComponentName&gt;Setting: &lt;ComponentSettingName&gt;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3552e73 ">
              <p>An incorrect value of a macro is defined. For example, in this file, 123 is
                defined as an invalid color value:
                Object=Mobile_App_Theme_Component_Settings__cName, Color,Description,Property
                Name,Property TypeDropdown, #123#, Sets the background color of the rectangle around
                the currently selected element.,selectedItemBackgroundColor, Color</p>
              <p style="margin-bottom:0;">An error
                message appears when you try to import the file. The error message lists the
                undefined component settings that you’re using.</p>
            </td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3552e76 ">Define a correct value of the macro.</td>

          </tr>
          <tr class="">
            <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d3552e70 ">Import file must only contain settings for a single component!.
              Found"&lt;ComponetName1&gt;" and"&lt;ComponetName2&gt;"</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d3552e73 ">Multiple component names exist in the theme component file.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d3552e76 ">Associate the theme component file with a single component name.</td>

          </tr>
        </tbody>
      </table>