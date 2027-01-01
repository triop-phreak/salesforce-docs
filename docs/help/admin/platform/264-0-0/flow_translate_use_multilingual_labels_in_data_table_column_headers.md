---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce622815dc9e9d3ceb3ab9c37f24d43ccd497b48003effa52782a3ce173eeaf3
title: Use Multilingual Labels in Data Table Column Headers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_translate_use_multilingual_labels_in_data_table_column_headers.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_translate_use_multilingual_labels_in_data_table_column_headers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2d513a636275bcc2a1e81f457fc82ca4c736a063d803e99c01868fec7a4aa6e
description: Add your translated column headers to the Data Table component using custom labels.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Use Multilingual Labels in Data Table Column Headers

Add your translated column headers to the Data Table component using custom labels.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d56727e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56727e57 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56727e57 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

Before you begin, create and translate your custom labels. From Setup, enter Custom Labels in the Quick Find box, and select **Custom Labels**.

1. In a Data Table component, click **Configure Columns**.
2. For Source Field, select the field to use for the column.
3. Select **Custom column label**.
    
    A new Label field appears.
4. In the new Label field, enter the resource that contains the custom label using the `{!$Label.customLabelName}` expression.
    
    The resource menu isn’t available in the Label field, so enter the expression instead of selecting it.
5. Repeat these steps for each column that you want to use a custom label.

#### See Also

- [_Salesforce Help_: Custom Labels](https://help.salesforce.com/s/articleView?id=platform.cl_about.htm&language=en_US)
- [_Salesforce Help_: Considerations for Translating Flows](https://help.salesforce.com/s/articleView?id=platform.workbench_flow_considerations.htm&language=en_US)
- [Translate Flow Screen Components](https://help.salesforce.com/s/articleView?id=platform.flow_translate.htm&release=264.0.0&type=5 "To use multilingual labels for most flow screen components, use Translation Workbench. Flow screen components in beta and some generally available flow screen components don’t support this functionality. For those generally available flow screen components, use the $Label global variable to specify custom labels. Create the custom labels before referencing them in a flow.")