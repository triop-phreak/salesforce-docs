---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ccef9a7a74a213e816119e546bc15573c84621401667baeb70051fb8918d5a7
title: Omniscript Custom Label Reference (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omniscript_custom_label_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_custom_label_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 180c14ed67fea34a9876e9040df2f82dfb09fa53d5aadc4fc0d0b86dd642de53
description: For the managed package runtime, this page contains tables listing the Omniscript element properties for which you must define custom labels and translations for multi-language Omniscripts, such as Omnistudio Data Mapper actions. To use a default translation, clear the property.
products:
  - Omnistudio
release: "264"
---
# Omniscript Custom Label Reference (Managed Package)

For the managed package runtime, this page contains tables listing the Omniscript element properties for which you must define custom labels and translations for multi-language Omniscripts, such as Omnistudio Data Mapper actions. To use a default translation, clear the property.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

If you are converting an Omniscript from single- to multi-language, specify valid custom label names or clear all translatable properties. If there is literal text in the property and no custom label exists, a **Missing label** error is displayed when you attempt to preview the script.

## Required Translations for LWC Omniscripts

The following table lists the properties for which Vlocity provides custom labels with default translations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d260866e67">
              <p style="margin-bottom:0;">Element</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d260866e73">
              <p style="margin-bottom:0;">Properties</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e67 ">
              <p style="margin-bottom:0;">All elements</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e73 ">
              <p style="margin-bottom:0;">label</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e67 ">
              <p style="margin-bottom:0;">Calculation Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e73 ">
              <p style="margin-bottom:0;">errorMessage.custom[n].message, errorMessage.default, failureNextLabel, failureGoBackLabel, inProgressMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e67 ">
              <p style="margin-bottom:0;">Checkbox</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e73 ">
              <p style="margin-bottom:0;">checkLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e67 ">
              <p style="margin-bottom:0;">Data Mapper Extract Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e73 ">
              <p style="margin-bottom:0;">errorMessage.custom[n].message, errorMessage.default, failureNextLabel, failureGoBackLabel, inProgressMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e67 ">
              <p style="margin-bottom:0;">Data Mapper Post Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e73 ">
              <p style="margin-bottom:0;">errorMessage.custom[n].message, errorMessage.default, failureNextLabel, failureGoBackLabel, inProgressMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e67 ">
              <p style="margin-bottom:0;">Data Mapper Transform Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e73 ">
              <p style="margin-bottom:0;">errorMessage.custom[n].message, errorMessage.default, failureNextLabel, failureGoBackLabel, inProgressMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e67 ">
              <p style="margin-bottom:0;">Disclosure</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e73 ">
              <p style="margin-bottom:0;">checkLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e67 ">
              <p style="margin-bottom:0;">DocuSign Envelope Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e73 ">
              <p style="margin-bottom:0;">errorMessage.custom[n].message, errorMessage.default, failureNextLabel, failureGoBackLabel, inProgressMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e67 ">
              <p style="margin-bottom:0;">DocuSign Signature Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e73 ">
              <p style="margin-bottom:0;">errorMessage.custom[n].message, errorMessage.default, failureNextLabel, failureGoBackLabel, inProgressMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e67 ">
              <p style="margin-bottom:0;">Edit Block</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e73 ">
              <p style="margin-bottom:0;">newLabel, editLabel, deleteLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e67 ">
              <p style="margin-bottom:0;">Email Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e73 ">
              <p style="margin-bottom:0;">errorMessage.custom[n].message, errorMessage.default, failureNextLabel, failureGoBackLabel, inProgressMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e67 ">
              <p style="margin-bottom:0;">Integration Procedure Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e73 ">
              <p style="margin-bottom:0;">errorMessage.custom[n].message, errorMessage.default, failureNextLabel, failureGoBackLabel, inProgressMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e67 ">
              <p style="margin-bottom:0;">Matrix Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e73 ">
              <p style="margin-bottom:0;">errorMessage.custom[n].message, errorMessage.default, failureNextLabel, failureGoBackLabel, inProgressMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e67 ">
              <p style="margin-bottom:0;">Multi-Select</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e73 ">
              <p style="margin-bottom:0;">options[i].value</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e67 ">
              <p style="margin-bottom:0;">PDF Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e73 ">
              <p style="margin-bottom:0;">errorMessage.custom[n].message, errorMessage.default, failureNextLabel, failureGoBackLabel, inProgressMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e67 ">
              <p style="margin-bottom:0;">Radio</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e73 ">
              <p style="margin-bottom:0;">options[i].value</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e67 ">
              <p style="margin-bottom:0;">Remote Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e73 ">
              <p style="margin-bottom:0;">errorMessage.custom[n].message, errorMessage.default, failureNextLabel, failureGoBackLabel, inProgressMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e67 ">
              <p style="margin-bottom:0;">Rest Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e73 ">
              <p style="margin-bottom:0;">errorMessage.custom[n].message, errorMessage.default, failureNextLabel, failureGoBackLabel, inProgressMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e67 ">
              <p style="margin-bottom:0;">Script Header</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e73 ">
              <p style="margin-bottom:0;">consoleTabLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e67 ">
              <p style="margin-bottom:0;">Select</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e73 ">
              <p style="margin-bottom:0;">options[i].value</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e67 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e73 ">
              <p style="margin-bottom:0;">cancelLabel, nextLabel, previousLabel, saveLabel, cancelMessage, saveMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e67 ">
              <p style="margin-bottom:0;">Type Ahead Block</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e73 ">
              <p style="margin-bottom:0;">newItemLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e67 ">
              <p style="margin-bottom:0;">Validation</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e73 ">
              <p style="margin-bottom:0;">messages[i].text</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d260866e446">
              <p style="margin-bottom:0;">Property</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d260866e452">
              <p style="margin-bottom:0;">Default Custom Label</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e446 ">
              <p style="margin-bottom:0;">cancelLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e452 ">
              <p style="margin-bottom:0;">OmnicancelLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e446 ">
              <p style="margin-bottom:0;">cancelMessage</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e452 ">
              <p style="margin-bottom:0;">OmnicancelMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e446 ">
              <p style="margin-bottom:0;">consoleTabLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e452 ">
              <p style="margin-bottom:0;">OmniconsoleTabLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e446 ">
              <p style="margin-bottom:0;">editLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e452 ">
              <p style="margin-bottom:0;">OmnieditLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e446 ">
              <p style="margin-bottom:0;">failureGoBackLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e452 ">
              <p style="margin-bottom:0;">OmnifailureGoBackLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e446 ">
              <p style="margin-bottom:0;">failureNextLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e452 ">
              <p style="margin-bottom:0;">OmnifailureNextLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e446 ">
              <p style="margin-bottom:0;">inProgressMessage</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e452 ">
              <p style="margin-bottom:0;">OmniinProgressMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e446 ">
              <p style="margin-bottom:0;">newItemLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e452 ">
              <p style="margin-bottom:0;">OmninewItemLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e446 ">
              <p style="margin-bottom:0;">newLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e452 ">
              <p style="margin-bottom:0;">OmninewLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e446 ">
              <p style="margin-bottom:0;">nextLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e452 ">
              <p style="margin-bottom:0;">OmninextLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e446 ">
              <p style="margin-bottom:0;">omniRequired</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e452 ">
              <p style="margin-bottom:0;">OmniRequired</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e446 ">
              <p style="margin-bottom:0;">postMessage</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e452 ">
              <p style="margin-bottom:0;">OmnipostMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e446 ">
              <p style="margin-bottom:0;">previousLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e452 ">
              <p style="margin-bottom:0;">OmnipreviousLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e446 ">
              <p style="margin-bottom:0;">remoteConfirmMsg</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e452 ">
              <p style="margin-bottom:0;">OmniremoteConfirmMsg</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e446 ">
              <p style="margin-bottom:0;">saveLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e452 ">
              <p style="margin-bottom:0;">OmnisaveLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e446 ">
              <p style="margin-bottom:0;">saveMessage</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e452 ">
              <p style="margin-bottom:0;">OmnisaveMessage</p>
            </td>

          </tr>
        </tbody>
      </table>

## Required Translations for Angular Omniscripts

The following table lists the properties for which Vlocity provides custom labels with default translations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d260866e728">
              <p style="margin-bottom:0;">Element</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d260866e734">
              <p style="margin-bottom:0;">Properties</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e728 ">
              <p style="margin-bottom:0;">All elements</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e734 ">
              <p style="margin-bottom:0;">label</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e728 ">
              <p style="margin-bottom:0;">Calculation Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e734 ">
              <p style="margin-bottom:0;">failureNextLabel, failureAbortLabel, redirectNextLabel, redirectPreviousLabel, inProgressMessage, failureAbortMessage, postMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e728 ">
              <p style="margin-bottom:0;">Checkbox</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e734 ">
              <p style="margin-bottom:0;">checkLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e728 ">
              <p style="margin-bottom:0;">Data Mapper Extract Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e734 ">
              <p style="margin-bottom:0;">failureNextLabel, failureAbortLabel, redirectNextLabel, redirectPreviousLabel, inProgressMessage, failureAbortMessage, postMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e728 ">
              <p style="margin-bottom:0;">Data Mapper Post Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e734 ">
              <p style="margin-bottom:0;">failureNextLabel, failureAbortLabel, redirectNextLabel, redirectPreviousLabel, inProgressMessage, failureAbortMessage, postMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e728 ">
              <p style="margin-bottom:0;">Data Mapper Transform Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e734 ">
              <p style="margin-bottom:0;">failureNextLabel, failureAbortLabel, redirectNextLabel, redirectPreviousLabel, inProgressMessage, failureAbortMessage, postMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e728 ">
              <p style="margin-bottom:0;">Delete Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e734 ">
              <p style="margin-bottom:0;">failureNextLabel, failureAbortLabel, redirectNextLabel, redirectPreviousLabel, inProgressMessage, failureAbortMessage, postMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e728 ">
              <p style="margin-bottom:0;">Disclosure</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e734 ">
              <p style="margin-bottom:0;">checkLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e728 ">
              <p style="margin-bottom:0;">DocuSign Envelope Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e734 ">
              <p style="margin-bottom:0;">failureNextLabel, failureAbortLabel, redirectNextLabel, redirectPreviousLabel, inProgressMessage, failureAbortMessage, postMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e728 ">
              <p style="margin-bottom:0;">DocuSign Signature Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e734 ">
              <p style="margin-bottom:0;">failureNextLabel, failureAbortLabel, inProgressMessage, failureAbortMessage, postMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e728 ">
              <p style="margin-bottom:0;">Done Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e734 ">
              <p style="margin-bottom:0;">consoleTabLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e728 ">
              <p style="margin-bottom:0;">Edit Block</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e734 ">
              <p style="margin-bottom:0;">newLabel, editLabel, deleteLabel, configProdModalCancel, configProdModalOk</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e728 ">
              <p style="margin-bottom:0;">Email Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e734 ">
              <p style="margin-bottom:0;">failureNextLabel, failureAbortLabel, redirectNextLabel, redirectPreviousLabel, inProgressMessage, failureAbortMessage, postMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e728 ">
              <p style="margin-bottom:0;">Filter Block</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e734 ">
              <p style="margin-bottom:0;">buttonLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e728 ">
              <p style="margin-bottom:0;">Integration Procedure Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e734 ">
              <p style="margin-bottom:0;">failureNextLabel, failureAbortLabel, redirectNextLabel, redirectPreviousLabel, inProgressMessage, failureAbortMessage, postMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e728 ">
              <p style="margin-bottom:0;">Matrix Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e734 ">
              <p style="margin-bottom:0;">failureNextLabel, failureAbortLabel, redirectNextLabel, redirectPreviousLabel, inProgressMessage, failureAbortMessage, postMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e728 ">
              <p style="margin-bottom:0;">PDF Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e734 ">
              <p style="margin-bottom:0;">failureNextLabel, failureAbortLabel, redirectNextLabel, redirectPreviousLabel, inProgressMessage, failureAbortMessage, postMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e728 ">
              <p style="margin-bottom:0;">Post to Object Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e734 ">
              <p style="margin-bottom:0;">failureNextLabel, failureAbortLabel, redirectNextLabel, redirectPreviousLabel, inProgressMessage, failureAbortMessage, postMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e728 ">
              <p style="margin-bottom:0;">Remote Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e734 ">
              <p style="margin-bottom:0;">failureNextLabel, failureAbortLabel, redirectNextLabel, redirectPreviousLabel, inProgressMessage, failureAbortMessage, postMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e728 ">
              <p style="margin-bottom:0;">Rest Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e734 ">
              <p style="margin-bottom:0;">failureNextLabel, failureAbortLabel, redirectNextLabel, redirectPreviousLabel, inProgressMessage, failureAbortMessage, postMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e728 ">
              <p style="margin-bottom:0;">Review Action</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e734 ">
              <p style="margin-bottom:0;">nextLabel, previousLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e728 ">
              <p style="margin-bottom:0;">Script header</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e734 ">
              <p style="margin-bottom:0;">consoleTabLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e728 ">
              <p style="margin-bottom:0;">Script header</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e734 ">
              <p>Array of persistent components. Set the label property:</p>
              <p style="margin-bottom:0;">persistentComponent[i].label</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e728 ">
              <p style="margin-bottom:0;">Step</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e734 ">
              <p style="margin-bottom:0;">previousLabel, nextLabel, cancelLabel, saveLabel, completeLabel, cancelMessage, saveMessage, completeMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e728 ">
              <p style="margin-bottom:0;">Submit</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e734 ">
              <p style="margin-bottom:0;">summaryLabel, submitLabel, reviseLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e728 ">
              <p style="margin-bottom:0;">Type Ahead Block</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e734 ">
              <p style="margin-bottom:0;">newItemLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e728 ">
              <p style="margin-bottom:0;">Validation (array of objects that have a text property)</p>
            </td>

            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e734 ">
              <p style="margin-bottom:0;">messages[i].text</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d260866e1171">
              <p style="margin-bottom:0;">Property</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d260866e1177">
              <p style="margin-bottom:0;">Default Custom Label</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1171 ">
              <p style="margin-bottom:0;">cancelLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1177 ">
              <p style="margin-bottom:0;">OmnicancelLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1171 ">
              <p style="margin-bottom:0;">cancelMessage</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1177 ">
              <p style="margin-bottom:0;">OmnicancelMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1171 ">
              <p style="margin-bottom:0;">completeLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1177 ">
              <p style="margin-bottom:0;">OmnicompleteLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1171 ">
              <p style="margin-bottom:0;">completeMessage</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1177 ">
              <p style="margin-bottom:0;">OmnicompleteMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1171 ">
              <p style="margin-bottom:0;">configProdModalCancel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1177 ">
              <p style="margin-bottom:0;">OmniconfigProdModalCancel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1171 ">
              <p style="margin-bottom:0;">configProdModalOk</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1177 ">
              <p style="margin-bottom:0;">OmniconfigProdModalOk</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1171 ">
              <p style="margin-bottom:0;">consoleTabLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1177 ">
              <p style="margin-bottom:0;">OmniconsoleTabLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1171 ">
              <p style="margin-bottom:0;">editLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1177 ">
              <p style="margin-bottom:0;">OmnieditLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1171 ">
              <p style="margin-bottom:0;">failureAbortLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1177 ">
              <p style="margin-bottom:0;">OmnifailureAbortLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1171 ">
              <p style="margin-bottom:0;">failureAbortMessage</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1177 ">
              <p style="margin-bottom:0;">OmnifailureAbortMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1171 ">
              <p style="margin-bottom:0;">failureNextLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1177 ">
              <p style="margin-bottom:0;">OmnifailureNextLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1171 ">
              <p style="margin-bottom:0;">inProgressMessage</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1177 ">
              <p style="margin-bottom:0;">OmniinProgressMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1171 ">
              <p style="margin-bottom:0;">newItemLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1177 ">
              <p style="margin-bottom:0;">OmninewItemLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1171 ">
              <p style="margin-bottom:0;">newLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1177 ">
              <p style="margin-bottom:0;">OmninewLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1171 ">
              <p style="margin-bottom:0;">nextLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1177 ">
              <p style="margin-bottom:0;">OmninextLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1171 ">
              <p style="margin-bottom:0;">postMessage</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1177 ">
              <p style="margin-bottom:0;">OmnipostMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1171 ">
              <p style="margin-bottom:0;">previousLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1177 ">
              <p style="margin-bottom:0;">OmnipreviousLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1171 ">
              <p style="margin-bottom:0;">redirectNextLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1177 ">
              <p style="margin-bottom:0;">OmniredirectNextLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1171 ">
              <p style="margin-bottom:0;">redirectPreviousLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1177 ">
              <p style="margin-bottom:0;">OmniredirectPreviousLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1171 ">
              <p style="margin-bottom:0;">reviseLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1177 ">
              <p style="margin-bottom:0;">OmnireviseLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1171 ">
              <p style="margin-bottom:0;">saveLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1177 ">
              <p style="margin-bottom:0;">OmnisaveLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1171 ">
              <p style="margin-bottom:0;">saveMessage</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1177 ">
              <p style="margin-bottom:0;">OmnisaveMessage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1171 ">
              <p style="margin-bottom:0;">submitLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1177 ">
              <p style="margin-bottom:0;">OmnisubmitLabel</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1171 ">
              <p style="margin-bottom:0;">summaryLabel</p>
            </td>

            <td data-label="Default Custom Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d260866e1177 ">
              <p style="margin-bottom:0;">OmnisummaryLabel</p>
            </td>

          </tr>
        </tbody>
      </table>