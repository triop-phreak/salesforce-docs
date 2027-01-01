---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cfee33c6d514a9896cb378460cce868bebbc02716ee531670a43d64185929cf
title: Delete a Blueprint in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_blueprints_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65eb2a3139d77e5b45e37280844edaf3053189b894cab134c614e97dc875f93b
description: Delete a draft or published blueprint from your workspace in Regrello.
products:
  - Cross Cloud
release: "264"
---
# Delete a Blueprint in Regrello

Delete a draft or published blueprint from your workspace in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d24117e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d24117e39 ">
              <p>This feature is a workspace that’s external to your Salesforce org and requires
                a Regrello license. </p>
              <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
                executive.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d24117e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24117e73 ">To delete a blueprint in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24117e73 ">Admin role or Publisher role</td>

          </tr>
        </tbody>
      </table>

When you delete a published blueprint, Regrello deletes the current version and all previous versions. Admins or the publisher of the current version can delete a published blueprint. Admins or any editor of the blueprint can delete a draft blueprint. Deleting a draft blueprint deletes only the draft. It doesn't affect the associated published blueprint or its previous versions.

If a blueprint is deleted, you can’t restore it.

1. In the navigation sidebar, click **Blueprints**.
2. Locate the blueprint that you want to delete.
3. Open the blueprint.
    1. For a draft blueprint, click **Edit.**
    2. For a published blueprint, click **Open**.
4. Click the **About** tab.
5. Click **Delete blueprint**.
6. Type the name of the blueprint.
7. Click **Confirm**.

Regrello deletes the blueprint.