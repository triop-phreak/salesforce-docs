---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4445711b5886dceb3743366b23a71bd4d97ad6130716061aa57afe3e28f845d
title: Feature Support Changes with Standard Designers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_feature_compatibility_standard_designers.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_feature_compatibility_standard_designers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4c602c80edb5a492b5d63e25731ccd7306afc011b5758f82d0391da9d6e9469
description: This table provides major feature support differences. It doesn't cover all supported features across both Omnistudio managed package and standard designers.
products:
  - Omnistudio
release: "264"
---
# Feature Support Changes with Standard Designers

This table provides major feature support differences. It doesn't cover all supported features across both Omnistudio managed package and standard designers.

For a complete list of supported features across both designers, see [Supported Features in Omnistudio and Omnistudio for Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_and_omnistudio_for_vlocity_products_and_features_support.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102492e47">Feature</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102492e50">Applicable for</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102492e53">Supported on Standard designer?</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d102492e56">Notes</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Feature" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d102492e47 ">Omniout</td>

          <td data-label="Applicable for" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d102492e50 ">Flexcards, Omniscripts, Data Mappers, Integration Procedures</td>

          <td data-label="Supported on Standard designer?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d102492e53 ">No</td>

          <td data-label="Notes" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d102492e56 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d102492e47 ">In-Product Help</td>

          <td data-label="Applicable for" class="slds-cell-wrap" style="vertical-align:top;" headers="d102492e50 ">Flexcards, Omniscripts, Data Mappers, Integration Procedures</td>

          <td data-label="Supported on Standard designer?" class="slds-cell-wrap" style="vertical-align:top;" headers="d102492e53 ">No</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d102492e56 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d102492e47 ">Export and Import</td>

          <td data-label="Applicable for" class="slds-cell-wrap" style="vertical-align:top;" headers="d102492e50 ">Flexcards, Omniscripts, Data Mappers, Integration Procedures</td>

          <td data-label="Supported on Standard designer?" class="slds-cell-wrap" style="vertical-align:top;" headers="d102492e53 ">Yes</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d102492e56 ">Use Salesforce CLI.</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d102492e47 ">Streaming API data source</td>

          <td data-label="Applicable for" class="slds-cell-wrap" style="vertical-align:top;" headers="d102492e50 ">Flexcards</td>

          <td data-label="Supported on Standard designer?" class="slds-cell-wrap" style="vertical-align:top;" headers="d102492e53 ">Yes</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d102492e56 ">Supported during run time, but not supported in the designer.</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d102492e47 ">Rich text editor with TinyMCE</td>

          <td data-label="Applicable for" class="slds-cell-wrap" style="vertical-align:top;" headers="d102492e50 ">Flexcards and Omniscripts</td>

          <td data-label="Supported on Standard designer?" class="slds-cell-wrap" style="vertical-align:top;" headers="d102492e53 ">Yes</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d102492e56 ">
            <p>The standard designer integrates TinyMCE with these elements:</p><a name="os_feature_compatibility_standard_designers__ul_wqf_sll_b2c"><!-- --></a>
            <ul id="os_feature_compatibility_standard_designers__ul_wqf_sll_b2c">
              <li dir="ltr">Omniscript Step</li>

              <li>Omniscript Disclosure</li>

              <li dir="ltr">Omniscript Text Block</li>

              <li dir="ltr">Flexcard Display Text</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d102492e47 ">Lightning Rich Text Editor</td>

          <td data-label="Applicable for" class="slds-cell-wrap" style="vertical-align:top;" headers="d102492e50 ">Flexcards and Omniscripts</td>

          <td data-label="Supported on Standard designer?" class="slds-cell-wrap" style="vertical-align:top;" headers="d102492e53 ">Yes</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d102492e56 ">See <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_differences_between_lightning_and_tinymce_rich_text_editors.htm&amp;release=264.0.0&amp;type=5" title="Omnistudio integrates the TinyMCE editor in the standard designer and managed package designer. However, you can switch to Lightning Rich Text Editor, if needed. Review the key differences between these editors. Before implementing any use cases with the Lighting Rich Text Editor, contact Salesforce Customer Support.">Differences Between Lightning and TinyMCE Rich Text Editors</a>.</td>

        </tr>
      </tbody>
    </table>