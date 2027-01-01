---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a49171fc18c8ea3eedab96f1cb700f24925489aa2786786a4e38da1cd84cb8bd
title: Conditionally Show Screen Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_screen_conditional_visibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screen_conditional_visibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b921d805adc7d09db57335c476345f9aff355eb8722f380f9804468c5032dfad
description: You can control when screen components appear based on conditions you set with conditional visibility.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Conditionally Show Screen Components

You can control when screen components appear based on conditions you set with conditional visibility.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d111341e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111341e59 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111341e59 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

1. For the screen component, expand the Set Component Visibility section.
2. Define the conditions for when the component is visible.
3. Define the filter logic if you entered multiple conditions.

#### See Also

- [Flow Conditional Visibility Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_design_conditional_visibility.htm&release=264.0.0&type=5 "Before you set visibility for a screen component, understand the behavior of conditional visibility in flows.")