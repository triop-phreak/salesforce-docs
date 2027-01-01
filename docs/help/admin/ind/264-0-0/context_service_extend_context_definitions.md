---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1239fb2c39edd933b594d90a210b939e0d8d809a188e84964ca028044b687d27
title: Extend a Context Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/context_service_extend_context_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.context_service_extend_context_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5fe53bf90b98047bbdf273ca06ea8643667cf3979e975ce28a118bb8a6dee494
description: Extend a standard definition from which you want to inherit all the standard components such as nodes, attributes, and mappings. Customize the extended definition by adding new components. Use the Sync Now option to instantly upgrade the standard components to their latest version.
products:
  - Manufacturing
release: "264"
---
# Extend a Context Definition

Extend a standard definition from which you want to inherit all the standard components such as nodes, attributes, and mappings. Customize the extended definition by adding new components. Use the Sync Now option to instantly upgrade the standard components to their latest version.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> editions for Industries clouds where Context Service is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6867e74">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6867e74 ">To extend context definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6867e74 ">Context Service Admin</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-context_service-264-0-0-production-enus/98e3c90f-e5ea-47f2-aa45-1ba51f832495/images/icon_important.png)

Important

- You can extend only standard context definitions.
- You can’t modify inherited standard components such as nodes, attributes, and mappings.
- To maintain data integrity, avoid performing a Sync in production orgs. First, perform the Sync in a sandbox org. Then, export the updated context definition as a package and deploy it to the production org.

1. From Setup, in the Quick Find box, enter Context Service, and then select **Context Definitions**.
2. On the Standard Definitions tab, from the action menu, select the standard definition that you want to extend, click ![Arrow pointing down](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-context_service-264-0-0-production-enus/98e3c90f-e5ea-47f2-aa45-1ba51f832495/context_service/images/context_service_down_arrow_icon.png), and then select **Extend**.

#### See Also

- [Create a Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_create_context_definitions.htm&release=264.0.0&type=5 "Create a context definition by choosing nodes, defining their relationship, adding attributes, and applying context tags.")
- [View, Edit, and Delete Saved Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_view_edit_saved_context_definitions.htm&release=264.0.0&type=5 "Extend or clone a standard definition, or clone a custom definition and modify it to meet your requirements. All your context definitions are listed on the Context Definitions page, under the Custom Definitions and Standard Definitions tabs. The Custom Definitions tab shows the definitions created by the customer, and the Standard Definitions tab shows the definitions available with the product.")
- [Upgrade a Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_upgrade_context_definitions.htm&release=264.0.0&type=5 "Extended context definitions are auto-upgraded to their latest version. When an extended definition is out of sync with the standard definition, use the Sync Now option to instantly upgrade the standard components to their latest version. Easily track the progress of the sync by checking the sync status.")
- [Context Service Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/context_service_overview.htm)
- [Context Service API (DELETE, GET)](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/connect_resources_context_service_runtime.htm?q=context+service)