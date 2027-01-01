---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb6e898f65cce75fe2ecb1e2e8d874360bf25b7de2bf9b58f76c8dafa31a7d51
title: Controls with Test IDs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_control_with_special.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_control_with_special.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 719d820b27e14074134e7a14f627eb8e75cfc03ca63a3a18461bbe330568ce9f
description: To enable test automation framework for the UI, a key automatedTest is defined in the info.JSON file that is packaged in Deployment.zip. Based on the value of the key, the test automation framework is enabled or disabled. When the Consumer Goods Cloud offline mobile app is deployed, the Consumer Goods Cloud Mobile App Framework reads the value of the key from the info.JSON file. If the value is true, Test IDs are generated and if the value is false, the Test IDs aren’t generated.
products:
  - Consumer Goods
release: "264"
---
# Controls with Test IDs

To enable test automation framework for the UI, a key automatedTest is defined in the info.JSON file that is packaged in Deployment.zip. Based on the value of the key, the test automation framework is enabled or disabled. When the Consumer Goods Cloud offline mobile app is deployed, the Consumer Goods Cloud Mobile App Framework reads the value of the key from the info.JSON file. If the value is true, Test IDs are generated and if the value is false, the Test IDs aren’t generated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

The following controls are enabled to use the Test IDs:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25129e64">Control</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d25129e67">Test ID Property</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">TriState</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 ">
            <p> &lt;name&gt;_Off </p>
            <p> &lt;name&gt;_Ignore </p>
            <p style="margin-bottom:0;"> &lt;name&gt;_On </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">TimerPicker</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 ">
            <p>text field of time control : name</p>
            <p> &lt;name&gt;_Clear </p>
            <p> &lt;name&gt;_Open </p>
            <p> TimePicker_Now </p>
            <p> TimePicker_Cancel </p>
            <p> TimePicker_Set </p>
            <p> Spinner_h_00 .. 23 </p>
            <p style="margin-bottom:0;"> Spinner_m_00 .. 55 (Stepsize = 5) </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">Tab</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 "> tabName </td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">Stepper</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 ">
            <p>Stepper : name</p>
            <p style="margin-bottom:0;">Numeric Text Box : name_I</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">Signature Control</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 ">
            <p>Signature image : &lt;name&gt;_Image</p>
            <p style="margin-bottom:0;">Signature Sketch area : &lt;name&gt;_Sketch</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">SelectionBox</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 "> name </td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">Searchfield</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 ">
            <p>search box :"SearchField"</p>
            <p style="margin-bottom:0;">clear icon : SearchField_Clear</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">Page Header</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 ">Module Label : "PageHeader"</td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">OptionsButton</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 ">fixed : "OptionsButton"</td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">Numberpad</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 ">
            <p>Keypad_one,</p>
            <p>Keypad_two, ...</p>
            <p> Keypad_plusminus </p>
            <p> Keypad_decimal </p>
            <p> Keypad_done </p>
            <p style="margin-bottom:0;"> Keypad_back </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">Navigation Panel (phone)</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 ">
            <p> NavigationPanel_&lt;id&gt; </p>
            <p> phoneNav_Up </p>
            <p> phoneNav_Down </p>
            <p> phoneNav_Prev </p>
            <p style="margin-bottom:0;"> phoneNav_Next </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">Navigation Menu (tablet)</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 ">
            <p> name </p>
            <p style="margin-bottom:0;">Navigation Button (burger icon) : NavigationButton</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">MenuItem</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 "> menuItemId </td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">Lookup</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 "> name </td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">InputAreaMultiline</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 "> name </td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">InputArea</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 "> name </td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">Index Bar</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 "> IndexBar_&lt;letter&gt; </td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">ImageButton</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 "> name </td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">GroupedListRow</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 ">first text element in the list row</td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">GroupedList</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 ">name</td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">GroupedButtonList</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 "> GroupedButtonList_&lt;item text&gt; </td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">EmbeddedList</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 "> name </td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">DatePickerField</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 ">
            <p>text field of the control : name</p>
            <p> &lt;name&gt;_Clear </p>
            <p> &lt;name&gt;_Open </p>
            <p> Spinner_month_January </p>
            <p> Spinner_month_December </p>
            <p> Spinner_day_1 .. 31 </p>
            <p> Spinner_year_2017 ... </p>
            <p> DatePicker_Cancel </p>
            <p> DatePicker_Today </p>
            <p style="margin-bottom:0;"> DatePicker_Set </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">ContextMenuItem</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 "> actionId </td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">Combo</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 "> name </td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">CheckBox</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 "> name </td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">Card Container</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 ">
            <p> &lt;Title&gt;_Collapse </p>
            <p style="margin-bottom:0;"> &lt;Title&gt;_Max </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">BreadCrumbControl</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 ">
            <p> BreadCrumbBack </p>
            <p style="margin-bottom:0;"> HierarchyRow_&lt;label&gt; </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">BackButton</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 ">fixed : "BackButton"</td>

        </tr>
        <tr class="">
          <td data-label="Control" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e64 ">Advanced Search</td>

          <td data-label="Test ID Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d25129e67 ">
            <p>OpenAdvSearch Icon : AdvancedSearchButton</p>
            <p>FavIcon : AdvancedSearch_FavIcon</p>
            <p>Cancel : AdvancedSearch_CancelButton</p>
            <p>Apply : "ConfirmButton"</p>
            <p>FavButton Save : AdvancedSearch_FavButton_Save</p>
            <p>FavButton Delete: AdvancedSearch_FavButton_Delete</p>
            <p>Comperator : __op__&lt;name&gt;</p>
            <p style="margin-bottom:0;">value : __value__&lt;name&gt;</p>
          </td>

        </tr>
      </tbody>
    </table>