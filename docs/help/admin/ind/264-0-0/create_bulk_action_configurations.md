---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 243adb736121296ead90e46e8b9c354be3319f5676d78a34c0a21d327f7271bd
title: Create Bulk Action Configurations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_bulk_action_configurations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_bulk_action_configurations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a480b9d87393b91a13639a478e05dddb357e70ae6d500b2a45f38fb379ba099b
description: Improve the productivity of your list creators by creating bulk action configurations that integrate with actionable lists and provide your list creators with easily accessible and relevant bulk actions on Bulk Action Panel. You can include Lightning Web Component actions, OmniScripts, and screen type flows in a bulk action configuration.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Bulk Action Configurations

Improve the productivity of your list creators by creating bulk action configurations that integrate with actionable lists and provide your list creators with easily accessible and relevant bulk actions on Bulk Action Panel. You can include Lightning Web Component actions, OmniScripts, and screen type flows in a bulk action configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Starter</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.actionable_list_members_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access Actionable List Members in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9579e78">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9579e78 ">To create bulk action configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9579e78 ">Actionable Segmentation permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Bulk Action Configurations, and then select **Bulk Action Configurations**.
2. Click **New**.
3. Click **Next**, and then name your bulk action configuration. The API name fills in automatically.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/images/icon_note.png)
    
    Note Bulk action configuration names can’t contain special characters except underscores and can’t exceed 40 characters. Special characters other than underscores are automatically removed from the API Name field. The API name must be unique and must begin with a letter. It must not include spaces, end with an underscore, or contain two consecutive underscores.
4. Click **Next**.
5. Select the object that you want to show specific actions for.
    
    You can create only one bulk action configuration per object. To search for a specific object, use the search field.
6. Click **Next**.
7. Select the actions that you want to include in the bulk action configuration.
    
    You can add up to 1,000 actions in a bulk action configuration. A hyphen in the Context column indicates an object-specific flow that contains the previously selected object or the Actionable List Member object as the input variable. The Context column shows LWC for Lightning Web Component actions. Only active OmniScripts are available for selection. To search for specific actions, use the search field.
8. Click **Next**.
9. Click ![Plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/sales_innovations/images/actionable_list_members/actionable_list_members_bap_plus.png) next to the action that you want to show on Bulk Action Panel.
    
    You can show up to 10 actions on Bulk Action Panel. To remove a selected action from Bulk Action Panel, click ![Cross icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/sales_innovations/images/actionable_list_members/actionable_list_members_bap_cross.png). To reorder the actions, drag the actions to a different position on Bulk Action Panel. The ![Valid drop point icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/sales_innovations/images/actionable_list_members/actionable_list_members_bap_valid_drop_point.png) icon indicates a valid place to drop the action. Bulk Action Panel shows out-of-the-box actions in dark blue. You can't reorder the out-of-the-box actions on Bulk Action Panel. To search for specific actions, use the search field.
10. Save your changes.

The bulk action configuration is saved and it appears on the Bulk Action Configurations page. When a list creator opens an actionable list, Bulk Action Panel shows the associated bulk actions. You can edit or delete a configuration by clicking ![Down arrow icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/sales_innovations/images/actionable_list_members/actionable_list_members_bap_down_arrow.png). The deletion of a configuration removes it from the Configurations list and removes the associated actions from Bulk Action Panel.

#### See Also

- [Bulk Actions for List Creators](https://help.salesforce.com/s/articleView?id=ind.actionable_list_members_create_bulk_actions.htm&release=264.0.0&type=5 "To help list creators perform bulk actions on the actionable list members or prospects in the Actionable List Members component, create Lightning web component-based bulk actions, screen flow-based bulk actions, and OmniScript-based bulk actions.")
- [Create an OmniScript](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_omniscript_8570.htm&type=5&language=en_US)