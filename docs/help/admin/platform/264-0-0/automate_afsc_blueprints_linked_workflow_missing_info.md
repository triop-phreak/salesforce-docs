---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01c139370aedcea232fd0506b31b93b36ddd25c29951300c28f1f60fe120aeb6
title: Resolve a Missing Information Warning on a Linked Workflow in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_blueprints_linked_workflow_missing_info.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_blueprints_linked_workflow_missing_info.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb7c2a7bc5a125ebe90de751a0a435c9e3c9ed554edc7cd00dce2035cae058ea
description: Identify and resolve a missing information state when a linked workflow can't start because the parent workflow didn't provide a required input field in Regrello.
products:
  - Cross Cloud
release: "264"
---
# Resolve a Missing Information Warning on a Linked Workflow in Regrello

Identify and resolve a missing information state when a linked workflow can't start because the parent workflow didn't provide a required input field in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d32647e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d32647e39 ">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d32647e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32647e73 ">To create workflows in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32647e73 ">Admin role, Creator role, or Workflow owner access</td>

          </tr>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32647e73 ">To manage workflows in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32647e73 ">Admin role, Workflow owner access, or Edit access</td>

          </tr>
        </tbody>
      </table>

When a linked child workflow requires an input field that the parent workflow didn't provide, the linked workflow enters a missing information state. The workflow halts at the linked workflow task until you manually map the missing data.

A missing information warning shows on the linked child workflow task in the parent workflow, and the parent blueprint preview shows the warning, when applicable.

To fix the problem, follow these steps:

1. In the navigation sidebar, click **Home**.
2. Open the parent workflow.
3. Locate the linked child workflow task with the missing information warning.
4. Open the task to see which required input fields are missing.
5. Map the missing fields to values in the parent workflow, or add the necessary fields to the parent blueprint.
6. Save your changes.

The linked workflow task can now proceed, and the missing information warning clears.