---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48170b9b1ebd1a66cf1bb4102d7b971db1a40cf9e5d5ec8c46ed6330921ea85e
title: Remove a Linked Workflow in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_blueprints_linked_remove_linked_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_linked_remove_linked_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f43ce6cd06bbb5b5d8388c4adcd0936146bdacae0a4eab4191b518c2e7c62126
description: After a workflow starts running from a blueprint, you can unlink a child workflow from the parent workflow without deleting the child workflow.
products:
  - Cross Cloud
release: "264"
---
# Remove a Linked Workflow in Regrello

After a workflow starts running from a blueprint, you can unlink a child workflow from the parent workflow without deleting the child workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d30928e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d30928e39 ">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d30928e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30928e73 ">To edit a blueprint in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30928e73 ">Admin role, Creator role, or a user with Edit access for the blueprint</td>

          </tr>
        </tbody>
      </table>

1. Open the parent workflow.
2. Click the trash can icon on the linked child workflow task.
3. Click **Unlink workflow**.

Regrello removes the child workflow from the parent but doesn't delete it. To delete the child workflow fully, open the child workflow and delete it from its About tab.