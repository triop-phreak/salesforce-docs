---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa33f8b316086d7aeceb98d612dd857072003d4d68fe75df14c37eb5b17cf753
title: Adding Custom Actions (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_custom_actions_edit_block.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_custom_actions_edit_block.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21b4500d5b5f81852277876872dbc5aac4b85960da4a8d2ab01fa1446a7899fc
description: For the managed package runtime, add custom actions to include additional functionality in your Edit Block.
products:
  - Omnistudio
release: "264"
---
# Adding Custom Actions (Managed Package)

For the managed package runtime, add custom actions to include additional functionality in your Edit Block.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To add a custom action:

1. Add an Action into the Edit Block.
2. Name the element. Actions in the Edit Block will appear in the dropdown beneath the default actions by default.
3. (Optional)To have an Action replace the default New, Edit, or Delete Actions in the User Interface, name the Action element, and append the action type.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d115386e72">
                  <p style="margin-bottom:0;">Replace Action</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d115386e78">
                  <p style="margin-bottom:0;">Example Element Name</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Replace Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d115386e72 ">
                  <p style="margin-bottom:0;">New</p>
                </td>

                <td data-label="Example Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d115386e78 ">
                  <p style="margin-bottom:0;">AddUserNew</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Replace Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d115386e72 ">
                  <p style="margin-bottom:0;">Edit</p>
                </td>

                <td data-label="Example Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d115386e78 ">
                  <p style="margin-bottom:0;">ChangeAddressEdit</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Replace Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d115386e72 ">
                  <p style="margin-bottom:0;">Delete</p>
                </td>

                <td data-label="Example Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d115386e78 ">
                  <p style="margin-bottom:0;">RemoveAccountDelete</p>
                </td>

              </tr>
            </tbody>
          </table>
4. Add a **Label** to the Action.
5. Configure the Action.