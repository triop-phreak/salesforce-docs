---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3de3f6a480c315ad41c96876733fdec713fc4c09ef781a0ad1cd583db1dad251
title: Delete an External Client App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/delete_an_external_client_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.delete_an_external_client_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba0bb9888c35fc1e06b72d1eeec328cc72e42984c7caf496aa7faef3817597ff
description: Delete the external client app from the org where it was created. Deleting an external client app breaks all integrations that use that app.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Delete an External Client App

Delete the external client app from the org where it was created. Deleting an external client app breaks all integrations that use that app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86333e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86333e66 ">To delete External Client Apps</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86333e66 ">Create, edit, and delete External Client Apps</td>

          </tr>
        </tbody>
      </table>

Deleting migrated, packaged external client apps is controlled by an org pref. To delete a migrated, packaged external client app, turn on Allow deletion of migrated packaged external client apps in External Client App Settings.

1. From Setup, in the Quick Find box, enter External Client Apps Manager, and then select **External Client Apps Manager**.
2. To open the app manager for the external client app, select the app’s name.
3. From the actions menu, select **Delete**, and then confirm that you want to delete the app.
    
    ![Screenshot of the menu that displays Disable, but the action icon opens two other options: Open manifest and Delete. Delete is highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/identity/images/delete-eca-action-menu.png)
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_warning.png)
    
    Warning Don't delete an external client app that is part of a released or installed package. When you delete an external client app that was migrated from a connected app, the connected app becomes active again. Pay careful attention when deleting external client apps with a Packaged distribution state. To protect your subscribers' integrations, confirm that the external client app isn't part of a released package before you delete it.