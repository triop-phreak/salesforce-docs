---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db115c3ea1f45b1c065a772ed0d90b0af70a18a8a05531e4fb6a62e56e916a44
title: Input Validations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkapi_input_validations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_input_validations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1675dcf12d62e5be950e7135a15cedbdc3b8066a15b66f74a3ab03281d90bf11
description: Consumer Goods Cloud supports the validation of user inputs before the data is saved to the database. Data in the modified Business Objects and List Objects is validated before storage. This provides enhanced security for the CG Cloud Offline Mobile app. The validation is performed on the length and the base type of the input. Process context variables that are used during runtime and aren’t saved aren’t validated. The validations are performed only if the InputValidationActive attribute is set to true.
products:
  - Consumer Goods
release: "264"
---
# Input Validations

Consumer Goods Cloud supports the validation of user inputs before the data is saved to the database. Data in the modified Business Objects and List Objects is validated before storage. This provides enhanced security for the CG Cloud Offline Mobile app. The validation is performed on the length and the base type of the input. Process context variables that are used during runtime and aren’t saved aren’t validated. The validations are performed only if the InputValidationActive attribute is set to true.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

Input validation option in CG Cloud: The `InputValidationActive` attribute is defined in the Info.JSON of the Deployment.zip file in Modeler and Configuration.JSON to enable the input validations feature. Info.JSON is used for customizing deployment and Configuration.JSON is used when the CG Cloud offline mobile app is executed in the browser.

## Validation Framework

The table defines the framework that is implemented for validations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9398e75">Contract</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9398e78">Validation</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Contract" class="slds-cell-wrap" style="vertical-align:top;" headers="d9398e75 ">BO,
              LO, or LI contracts</td>

            <td data-label="Validation" class="slds-cell-wrap" style="vertical-align:top;" headers="d9398e78 ">An error is logged if the type attribute of a simple property starts with two
              underscores (__). If the correlated data source is external and doesn’t have a matching
              attribute for the simple properties, then a validation warning is logged.</td>

          </tr>
          <tr class="">
            <td data-label="Contract" class="slds-cell-wrap" style="vertical-align:top;" headers="d9398e75 ">Business Logic contracts</td>

            <td data-label="Validation" class="slds-cell-wrap" style="vertical-align:top;" headers="d9398e78 ">A validation error is displayed if an attempt is made to access <code>AppManager.TYPES, AppManager._TYPES, or
        AppManager.getTypes()</code>.</td>

          </tr>
          <tr class="">
            <td data-label="Contract" class="slds-cell-wrap" style="vertical-align:top;" headers="d9398e75 ">Process contracts</td>

            <td data-label="Validation" class="slds-cell-wrap" style="vertical-align:top;" headers="d9398e78 ">The <code>disableInputValidation</code> attribute is added.
              Possible values are true and false.</td>

          </tr>
          <tr class="">
            <td data-label="Contract" class="slds-cell-wrap" style="vertical-align:top;" headers="d9398e75 ">Datasource contracts</td>

            <td data-label="Validation" class="slds-cell-wrap" style="vertical-align:top;" headers="d9398e78 ">The <code>businessObjectClass</code> must be
              specified.</td>

          </tr>
          <tr class="">
            <td data-label="Contract" class="slds-cell-wrap" style="vertical-align:top;" headers="d9398e75 ">Domain repository</td>

            <td data-label="Validation" class="slds-cell-wrap" style="vertical-align:top;" headers="d9398e78 ">
              <p>A warning is logged for all data types in these scenarios:</p>
              <ul>
                <li>Data types don’t have any length defined or have
                  length="
                  ".</li>

                <li>Data types don’t have any base type defined or have
                  baseType="
                  ".</li>

              </ul>
              <p>An error is logged if the name attribute of a type starts with two underscores (__).</p>
              <p style="margin-bottom:0;">Input validation can’t be performed for types that don’t define a length or a base
                type.</p>
            </td>

          </tr>
        </tbody>
      </table>

Customizers can add an attribute, `disableInputValidation`, to the process with the value as true to skip the validation for the process.

## Validation Message

The table describes the structure of the input validation messages that are displayed and logged.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_note.png)

Note Customizers can localize the text messages that are stored as Framework labels (English as default) but can’t localize the log messages.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9398e194">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9398e197">Message Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9398e200">Validation Message</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9398e203">Occurrence</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d9398e194 ">Input length exceeding the predefined maximum limit.</td>

            <td data-label="Message Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9398e197 ">Text</td>

            <td data-label="Validation Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d9398e200 ">Input #processContextValue# is too long.</td>

            <td data-label="Occurrence" class="slds-cell-wrap" style="vertical-align:top;" headers="d9398e203 ">Displayed one time per error.</td>

          </tr>
          <tr class="">
            <td data-label="Message Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9398e197 ">Log</td>

            <td data-label="Validation Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d9398e200 ">The value <code>+ value +</code> of length <code>+ inputLength +</code> isn’t valid for <code>+
         property.name +</code> with max. length <code>+ allowedLength
         +</code> in <code>+ object.$type +</code> located at <code>+ path +</code>.</td>

            <td data-label="Occurrence" class="slds-cell-wrap" style="vertical-align:top;" headers="d9398e203 ">Logged one time per error.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d9398e194 ">Input has invalid base type.</td>

            <td data-label="Message Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9398e197 ">Text</td>

            <td data-label="Validation Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d9398e200 ">One or more objects contain invalid values. Contact your admin.</td>

            <td data-label="Occurrence" class="slds-cell-wrap" style="vertical-align:top;" headers="d9398e203 ">Displayed one time for multiple errors.</td>

          </tr>
          <tr class="">
            <td data-label="Message Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9398e197 ">Log</td>

            <td data-label="Validation Message" class="slds-cell-wrap" style="vertical-align:top;" headers="d9398e200 ">The value
              '"
              + value + "' of type '" + typeof(value) + "' isn’t valid for '" + property.name + "' of
              type", typeInfo, "in '" + object.$type + "' located at '" + path +
              "'.</td>

            <td data-label="Occurrence" class="slds-cell-wrap" style="vertical-align:top;" headers="d9398e203 ">Logged one time per error.</td>

          </tr>
        </tbody>
      </table>

## Validation in Master Detail Section Page

With input validation enabled, CG Cloud offline mobile app framework supports validation of objects in the detail section when the user changes the selection in the master section of a master detail section page or taps the Back button in the page header.

If the validation fails because of length or base type mismatch errors in the list item object from which the selection is being changed, a validation message is displayed. The object selection is handled based on the buttons (Back or Discard) tapped in the message window.

![sample validation message](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/cg_modeler_frameworkapi_input_validation_sample_page.png)

## Sample Input Validation Messages

If input validation is enabled and the user enters input, text and decimal number in this example, beyond the limits configured in the backend into corresponding input fields on a page, then the validation message appears as shown.

![Length Validation Sample Message](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/cg_modeler_frameworkapi_length_validation_sample.png)

If input validation is enabled and the user enters input with invalid base type into corresponding input fields on a page, then the validation message appears as shown.

![Invalid Base Type Same Message](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/consumer_goods_retail_vscode_modeler/images/cg_modeler_frameworkapi_basetype_validation_sample.png)