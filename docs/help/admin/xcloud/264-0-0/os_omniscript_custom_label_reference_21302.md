---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 314443223edb695d41ec2a33e9cb69446986d776bc39ff72f183d39bcc1a6815
title: Omniscript Custom Label Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omniscript_custom_label_reference_21302.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_custom_label_reference_21302.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88051159fd7f5e8b82947f7739e94e444eef18bb062b0dc74b98b488c7322d85
description: Review the Omniscript element properties for which you must define custom labels and translations for multi-language Omniscripts. To use a default translation, clear the property.
products:
  - Omnistudio
release: "264"
---
# Omniscript Custom Label Reference

Review the Omniscript element properties for which you must define custom labels and translations for multi-language Omniscripts. To use a default translation, clear the property.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note

If you are converting an Omniscript from single- to multi-language, specify valid custom label names or clear all translatable properties. If there is literal text in the property and no custom label exists, a **Missing label** error is displayed when you attempt to preview the script.

## Required Translations for Omniscripts

This table lists the properties for which Omnistudio provides custom labels with default translations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71170e56">
              <p style="margin-bottom:0;">Element</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71170e62">
              <p style="margin-bottom:0;">Properties</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e56 ">
              <p style="margin-bottom:0;">All elements</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e62 ">
              <p style="margin-bottom:0;">label</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e56 ">
              <p style="margin-bottom:0;">Calculation Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e62 ">
              <p style="margin-bottom:0;">errorMessage.custom[n].message, errorMessage.default, failureNextLabel,
                failureGoBackLabel, inProgressMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e56 ">
              <p style="margin-bottom:0;">Checkbox</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e62 ">
              <p style="margin-bottom:0;">checkLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e56 ">
              <p style="margin-bottom:0;">Omnistudio Data Mapper Extract Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e62 ">
              <p style="margin-bottom:0;">errorMessage.custom[n].message, errorMessage.default, failureNextLabel,
                failureGoBackLabel, inProgressMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e56 ">
              <p style="margin-bottom:0;">Data Mapper Post Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e62 ">
              <p style="margin-bottom:0;">errorMessage.custom[n].message, errorMessage.default, failureNextLabel,
                failureGoBackLabel, inProgressMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e56 ">
              <p style="margin-bottom:0;">Data Mapper Transform Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e62 ">
              <p style="margin-bottom:0;">errorMessage.custom[n].message, errorMessage.default, failureNextLabel,
                failureGoBackLabel, inProgressMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e56 ">
              <p style="margin-bottom:0;">Disclosure</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e62 ">
              <p style="margin-bottom:0;">checkLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e56 ">
              <p style="margin-bottom:0;">DocuSign Envelope Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e62 ">
              <p style="margin-bottom:0;">errorMessage.custom[n].message, errorMessage.default, failureNextLabel,
                failureGoBackLabel, inProgressMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e56 ">
              <p style="margin-bottom:0;">DocuSign Signature Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e62 ">
              <p style="margin-bottom:0;">errorMessage.custom[n].message, errorMessage.default, failureNextLabel,
                failureGoBackLabel, inProgressMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e56 ">
              <p style="margin-bottom:0;">Edit Block</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e62 ">
              <p style="margin-bottom:0;">newLabel, editLabel, deleteLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e56 ">
              <p style="margin-bottom:0;">Email Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e62 ">
              <p style="margin-bottom:0;">errorMessage.custom[n].message, errorMessage.default, failureNextLabel,
                failureGoBackLabel, inProgressMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e56 ">
              <p style="margin-bottom:0;">Integration Procedure Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e62 ">
              <p style="margin-bottom:0;">errorMessage.custom[n].message, errorMessage.default, failureNextLabel,
                failureGoBackLabel, inProgressMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e56 ">
              <p style="margin-bottom:0;">Matrix Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e62 ">
              <p style="margin-bottom:0;">errorMessage.custom[n].message, errorMessage.default, failureNextLabel,
                failureGoBackLabel, inProgressMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e56 ">
              <p style="margin-bottom:0;">Multi-Select</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e62 ">
              <p style="margin-bottom:0;">options[i].value</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e56 ">
              <p style="margin-bottom:0;">PDF Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e62 ">
              <p style="margin-bottom:0;">errorMessage.custom[n].message, errorMessage.default, failureNextLabel,
                failureGoBackLabel, inProgressMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e56 ">
              <p style="margin-bottom:0;">Radio</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e62 ">
              <p style="margin-bottom:0;">options[i].value</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e56 ">
              <p style="margin-bottom:0;">Remote Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e62 ">
              <p style="margin-bottom:0;">errorMessage.custom[n].message, errorMessage.default, failureNextLabel,
                failureGoBackLabel, inProgressMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e56 ">
              <p style="margin-bottom:0;">Rest Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e62 ">
              <p style="margin-bottom:0;">errorMessage.custom[n].message, errorMessage.default, failureNextLabel,
                failureGoBackLabel, inProgressMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e56 ">
              <p style="margin-bottom:0;">Script Header</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e62 ">
              <p style="margin-bottom:0;">consoleTabLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e56 ">
              <p style="margin-bottom:0;">Select</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e62 ">
              <p style="margin-bottom:0;">options[i].value</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e56 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e62 ">
              <p style="margin-bottom:0;">cancelLabel, nextLabel, previousLabel, saveLabel, cancelMessage,
                saveMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e56 ">
              <p style="margin-bottom:0;">Type Ahead Block</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e62 ">
              <p style="margin-bottom:0;">newItemLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e56 ">
              <p style="margin-bottom:0;">Validation</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e62 ">
              <p style="margin-bottom:0;">messages[i].text</p>
            </td>

          </tr>
        </tbody>
      </table>

Omnistudio provides some standard labels that you can use as the default in your translations. You can find these labels by searching for Omni in the custom labels of your org.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71170e441">
              <p style="margin-bottom:0;">Property</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d71170e447">
              <p style="margin-bottom:0;">Default Custom Label</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e441 ">
              <p style="margin-bottom:0;">cancelLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e447 ">
              <p style="margin-bottom:0;">OmnicancelLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e441 ">
              <p style="margin-bottom:0;">cancelMessage</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e447 ">
              <p style="margin-bottom:0;">OmnicancelMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e441 ">
              <p style="margin-bottom:0;">consoleTabLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e447 ">
              <p style="margin-bottom:0;">OmniconsoleTabLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e441 ">
              <p style="margin-bottom:0;">editLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e447 ">
              <p style="margin-bottom:0;">OmnieditLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e441 ">
              <p style="margin-bottom:0;">failureGoBackLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e447 ">
              <p style="margin-bottom:0;">OmnifailureGoBackLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e441 ">
              <p style="margin-bottom:0;">failureNextLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e447 ">
              <p style="margin-bottom:0;">OmnifailureNextLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e441 ">
              <p style="margin-bottom:0;">inProgressMessage</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e447 ">
              <p style="margin-bottom:0;">OmniinProgressMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e441 ">
              <p style="margin-bottom:0;">newItemLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e447 ">
              <p style="margin-bottom:0;">OmninewItemLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e441 ">
              <p style="margin-bottom:0;">newLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e447 ">
              <p style="margin-bottom:0;">OmninewLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e441 ">
              <p style="margin-bottom:0;">nextLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e447 ">
              <p style="margin-bottom:0;">OmninextLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e441 ">
              <p style="margin-bottom:0;">omniRequired</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e447 ">
              <p style="margin-bottom:0;">OmniRequired</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e441 ">
              <p style="margin-bottom:0;">postMessage</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e447 ">
              <p style="margin-bottom:0;">OmnipostMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e441 ">
              <p style="margin-bottom:0;">previousLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e447 ">
              <p style="margin-bottom:0;">OmnipreviousLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e441 ">
              <p style="margin-bottom:0;">remoteConfirmMsg</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e447 ">
              <p style="margin-bottom:0;">OmniremoteConfirmMsg</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e441 ">
              <p style="margin-bottom:0;">saveLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e447 ">
              <p style="margin-bottom:0;">OmnisaveLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e441 ">
              <p style="margin-bottom:0;">saveMessage</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d71170e447 ">
              <p style="margin-bottom:0;">OmnisaveMessage</p>
            </td>

          </tr>
        </tbody>
      </table>