---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9db52a83a4d9710ac3a7c106db698d0c208b6a3b036140a9c433bbb8866887b
title: Add Custom Labels to Supported Fields on a Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_custom_labels_to_supported_fields_on_a_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_custom_labels_to_supported_fields_on_a_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12673f224661bdbadfe73ba37eb661f3992b565e8c2c7d91996dbe8c7b39cd9b
description: For the managed package runtime, add custom labels to supported Flexcard element fields with the {Label} merge field. Custom labels are custom text values that can be accessed from Apex classes, Visualforce pages, or Lightning components. Add custom labels if your Flexcard supports multiple languages. The values can be translated into any language Salesforce supports.
products:
  - Omnistudio
release: "264"
---
# Add Custom Labels to Supported Fields on a Flexcard (Managed Package)

For the managed package runtime, add custom labels to supported Flexcard element fields with the `{Label}` merge field. Custom labels are custom text values that can be accessed from Apex classes, Visualforce pages, or Lightning components. Add custom labels if your Flexcard supports multiple languages. The values can be translated into any language Salesforce supports.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

Confirm available custom labels in your org at Setup > Custom Labels. See [Custom Labels](https://help.salesforce.com/articleView?id=cl_about.htm&amp;type=5&language=en_US).

Enable multi-language support. See [Enable Multi-Language Support on a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_multi_language_support_on_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, enable multi-language support on a Flexcard from the Flexcard Designer. When the multi-language support feature is on, all custom labels are updated and not cached.").

You can use HTML markup to format a custom label's **Value** or **Translation Text**. For example, to begin on a new line, use `<br/>`.

1. From the Flexcards tab, click a version of a Flexcard to open the Flexcard Designer.
2. Select a supported element. Flexcards support the `{Label}` merge field on the following elements:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68302e101">
                  <p style="margin-bottom:0;">Element</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68302e107">
                  <p style="margin-bottom:0;">Supported Fields</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d68302e101 ">
                  <p style="margin-bottom:0;">Field</p>
                </td>

                <td data-label="Supported Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d68302e107 ">
                  <p style="margin-bottom:0;">Label, Placeholder</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d68302e101 ">
                  <p style="margin-bottom:0;">Text</p>
                </td>

                <td data-label="Supported Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d68302e107 ">
                  <p style="margin-bottom:0;">Inside the Rich Text Editor</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d68302e101 ">
                  <p style="margin-bottom:0;">Action</p>
                </td>

                <td data-label="Supported Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d68302e107 ">
                  <p style="margin-bottom:0;">Label</p>
                </td>

              </tr>
            </tbody>
          </table>
3. From the Properties panel, enter `{Label.customLabelName}` in a supported field. For example, to display the **AccountName** custom label as the **Label** for a Field element that displays the name of an Account, enter {Label.AccountName}.
    
    ![FlexCard custom label merge field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/flexcard_custom_label_merge_field.png)