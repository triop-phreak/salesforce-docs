---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93da2e10a6a848ab41875afcf6c39262daaad6666d9d27e7fe9e2d58c13b1eda
title: Set Up Custom Labels for Run-Time Message Translation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_set_up_translation_labels.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_set_up_translation_labels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ae34c4dfb8f7976e92b26e650d1ef5413748155372e5c6db11913e710d53974
description: Enable translations for run-time messages defined in your constraint model by creating unique, translatable custom labels for the messages. The labels you set up replace the original static message text in the CML to facilitate translation. During run time, the messages appear in different languages, based on the sales reps’ locale and the translation settings of their Salesforce org. With this support, sales reps can see important configuration information in their local languages, which accelerates troubleshooting and improves usability.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Custom Labels for Run-Time Message Translation

Enable translations for run-time messages defined in your constraint model by creating unique, translatable custom labels for the messages. The labels you set up replace the original static message text in the CML to facilitate translation. During run time, the messages appear in different languages, based on the sales reps’ locale and the translation settings of their Salesforce org. With this support, sales reps can see important configuration information in their local languages, which accelerates troubleshooting and improves usability.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d79787e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79787e80 ">To create or edit a constraint model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79787e80 ">Product Configuration Constraints Designer permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79787e80 ">To create and manage custom labels:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79787e80 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before creating custom labels:

- Enable translations in your org by [enabling Translation Workbench](https://help.salesforce.com/s/articleView?id=platform.customize_wbench.htm&language=en_US) and [adding the languages for which you want to support translations](https://help.salesforce.com/s/articleView?id=platform.adding_and_editing_translated_languages.htm&language=en_US).
- Save your constraint model with the messages you want to translate. The Add Labels button is enabled only after you save your model. All the run-time messages defined in your saved constraint model are extracted and listed for custom label definition.

1. From the App Launcher, find and select **Constraint Models**.
2. From the constraint models list view page, click the model you want to add custom labels for.
3. In the constraint model details page, select the version of the model you want to open.
4. On the Constraint Builder, click **Add Labels**.
5. In the Add Translation Labels for Messages window, specify a unique custom label for each message that you want to translate.
    
    Messages that don’t have a custom label associated with them aren’t translated to the user’s chosen language during run time.
    
    ![Add Translation Labels for Messages window that shows custom label assignment for messages](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_add_labels.png)
    
    Custom labels must start with a letter and contain only alphanumeric characters and underscores. Labels are case-insensitive.

The custom labels that you assign to the messages replace the message text in your CML code. Manage all future changes to these labels from the Custom Labels page in Setup. See [Custom Labels](https://help.salesforce.com/s/articleView?id=platform.cl_about.htm&language=en_US).

## Reuse Existing Custom Labels

If you have existing custom labels that you want to reuse in your constraint model, add the label reference by using the type-ahead functionality or by providing the full label syntax in the CML Editor or Visual Builder.

- In the Visual Builder, search for and select the custom label from the Run-time Message field on the constraint components.
- In the CML Editor, use the $Label.labelName syntax to reference a custom label in your CML code.