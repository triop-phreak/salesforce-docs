---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91555ad10c4b99ad82abbbee22157f51c8c670a9806ebdc19d65233af99b980e
title: Translate Tooltip Help Text in Omniscripts (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_translate_tooltip_help_text_in_omniscripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_translate_tooltip_help_text_in_omniscripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 504deeeb8462de0a5e6addaa6086fd795af0a0a5fcff83ea68511aaccd0e0bed
description: For the managed package runtime, display tooltip help text with multiple translations in multi-language LWC Omniscripts. You must use custom labels to add help text in multi-language Omniscripts. If a custom label is not defined for a help text tooltip, an error renders.
products:
  - Omnistudio
release: "264"
---
# Translate Tooltip Help Text in Omniscripts (Managed Package)

For the managed package runtime, display tooltip help text with multiple translations in multi-language LWC Omniscripts. You must use custom labels to add help text in multi-language Omniscripts. If a custom label is not defined for a help text tooltip, an error renders.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d290730e49">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d290730e49 ">
              <p style="margin-bottom:0;">Available beginning with Vlocity Insurance and Health Summer '20 and CME Fall
                '20.</p>
            </td>

          </tr>
        </tbody>
      </table>

Before You Begin

Define custom labels for your help text. See [Define Custom Label Translations in Multi-Language Omniscripts (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_define_custom_label_translations_in_multi_language_omniscripts.htm&release=264.0.0&type=5 "For the managed package runtime, define translations for custom labels in multi-language Omniscripts using the Omniscript's Edit Translations window. Build a simple example Omniscript with translated Text and Text Block elements.").

1. In your Omniscript, select an element that requires help text translation.
2. In the element's properties, click **Help Options**.
3. Check **Activate Help Text**.
4. In the **Help Text** field, enter the custom label.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/owchelptext.png)
5. Preview the Omniscript to render the custom labels.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    Custom labels do not render in design mode. You must preview the Omniscript to render the custom labels correctly.