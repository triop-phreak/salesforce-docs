---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad54903da01be702a9e4d7a61b8ec5656fbab753eb95d9ff05eee872de38e98e
title: View, Edit, and Delete Saved Context Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/context_service_view_edit_saved_context_definitions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.context_service_view_edit_saved_context_definitions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd308f8aae4bc563911e493a4dc4b16e72e198f5e78bc71488928f3dd1ca93ec
description: Extend or clone a standard definition, or clone a custom definition and modify it to meet your requirements. All your context definitions are listed on the Context Definitions page, under the Custom Definitions and Standard Definitions tabs. The Custom Definitions tab shows the definitions created by the customer, and the Standard Definitions tab shows the definitions available with the product.
products:
  - Manufacturing
release: "264"
---
# View, Edit, and Delete Saved Context Definitions

Extend or clone a standard definition, or clone a custom definition and modify it to meet your requirements. All your context definitions are listed on the Context Definitions page, under the Custom Definitions and Standard Definitions tabs. The Custom Definitions tab shows the definitions created by the customer, and the Standard Definitions tab shows the definitions available with the product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> editions for Industries clouds where Context Service is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d993e76">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d993e76 ">To load, view, edit, and delete context definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d993e76 ">
              <p style="margin-bottom:0;">Context Service Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

On the Context Definitions page, you can create, delete, edit, extend, upgrade, and clone a context definition. You can also make a context definition active or inactive.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-context_service-264-0-0-production-enus/98e3c90f-e5ea-47f2-aa45-1ba51f832495/images/icon_note.png)

Note You can extend or clone a standard definition, or clone a custom definition, and modify it to meet your new requirements.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-context_service-264-0-0-production-enus/98e3c90f-e5ea-47f2-aa45-1ba51f832495/images/icon_important.png)

Important

Changes made to Salesforce metadata (such as modifying Salesforce Object fields) can take up to 24 hours to reflect in a context instance.

To clear the runtime schema cache make a DELETE request to the endpoint /connect/context-runtime-schema/clear. The cache is then refreshed during the next context build request.

## Load Context Definitions

Load context definitions for your org.

1. From Setup, in the Quick Find box, enter Context Service, and then select **Context Service Settings**.
2. To load the predefined context definitions, turn on the toggle next to Context Definitions.

## View Context Definitions

View all your context definitions on the Context Definitions page.

1. From Setup, in the Quick Find box, enter Context Service, and then select **Context Definitions**.
2. On the Standard Definitions and Custom Definitions tabs, view all the context definitions associated with your solution.

## Edit Context Definitions

You can edit an active or an inactive context definition. You can delete only an inactive context definition. When a context definition is active, you can add new instances of the artifacts such as nodes, attributes, and mappings, but you can't edit or delete the existing artifacts.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-context_service-264-0-0-production-enus/98e3c90f-e5ea-47f2-aa45-1ba51f832495/images/icon_important.png)

Important

- You can’t edit or delete a standard context definition that’s shipped with your Industries Cloud solution. You can extend or clone it and make your modifications.
- For the newly added node or attribute of an exisiting node, make sure that you create a mapping to capture the relevant data input.
- The deletion of a parent node deletes the child nodes associated with it.

1. From Setup, in the Quick Find box, enter Context Service, and then select **Context Definitions**.
2. Edit a context definition.
    - From the action menu, select the definition that you want to edit, click ![Arrow pointing down](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-context_service-264-0-0-production-enus/98e3c90f-e5ea-47f2-aa45-1ba51f832495/context_service/images/context_service_down_arrow_icon.png) , and then select **Edit**.
    - On the Context Definition Details page, click the definition that you want to edit, and then select **Edit**.
3. Make your edits, and then save your changes.

## Delete Context Definitions

Delete your context definitions.

1. From Setup, in the Quick Find box, enter Context Service, then select **Context Definitions**.
2. Select the context definition that you’d like to delete.
3. Click ![Dropdown icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-context_service-264-0-0-production-enus/98e3c90f-e5ea-47f2-aa45-1ba51f832495/context_service/images/context_service_down_arrow_icon.png) and select **Delete**.