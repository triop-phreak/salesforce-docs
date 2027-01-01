---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40db042e053fb6631d4672b49a03e16c5e9e3c8640d524ae57c46b0ca47897b3
title: OmniForm Action for Integration Procedures (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omniform_action_for_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omniform_action_for_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 661082fdf1c40108dc89ecde853eb822a6d1c7056a0aae150ed1dd955043fc5c
description: For the managed package runtime, the OmniForm Action launches the specified OmniForm.
products:
  - Omnistudio
release: "264"
---
# OmniForm Action for Integration Procedures (Managed Package)

For the managed package runtime, the OmniForm Action launches the specified OmniForm.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

For pre-processing actions to be executed before the OmniForm is displayed, add one or more Integration Procedure steps before the step that contains the OmniForm. For post-processing, add a single Integration Procedure step following the OmniForm step. The post-processing step is executed when the user clicks Submit.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221635e51">
              <p style="margin-bottom:0;">Property</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221635e57">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d221635e51 ">
              <p style="margin-bottom:0;">Type</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d221635e57 ">
              <p style="margin-bottom:0;">Determines the Salesforce tab on which the script is listed.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d221635e51 ">
              <p style="margin-bottom:0;">Sub Type</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d221635e57 ">
              <p style="margin-bottom:0;">Determines how the script displays on the tab’s child menu</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d221635e51 ">
              <p style="margin-bottom:0;">Language</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d221635e57 ">
              <p>The language of the OmniForm. If the language is "Multi-Language,"
                you must specify the target language by creating a LanguageCode key/value
                pair in Remote Options. You can specify the language code using a merge
                field, which enables the caller to configure the language dynamically, as
                shown in the following figure.</p>
              <p style="margin-bottom:0;">
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:100px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/omniform_multilanguage.png" alt="image"></span>
              </p>
            </td>

          </tr>
        </tbody>
      </table>