---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f2010c1ef26ffc0d8d54c425e651f846108c90be50a7e30e2bc1a34b090df3f
title: Manage the Entity Activity Log in Marketing Cloud Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_getstarted_manage_entity_activity_log.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_getstarted_manage_entity_activity_log.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb6f23d890194c8091444664a7804c586ab8185648ff6eea821af2a28cfa2d74
description: The entity activity log shows a detailed view of any changes made to a specific entity, such as a data stream, report, or collection.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Manage the Entity Activity Log in Marketing Cloud Intelligence

The entity activity log shows a detailed view of any changes made to a specific entity, such as a data stream, report, or collection.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d20459e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d20459e38 ">To monitor entity activity logs</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20459e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

The entity log is available for the following entities:

- Data stream - In order to view the activity log, make sure to expand the advanced settings.
- Report
- User
- Workspace
- Account
- Calculated dimension
- Calculated measurement
- Pivot table
- Goals
- Actions
- User profile
- Workspace advanced settings
- Workspace tagging
- Workflow
- Data stream template
- Data load rules
- Hierarchies
- Data fusion
- Filtered measurements
- Highlighting rules
- Collections
- Dashboard page

To view the entity activity log for any entity other than collections or dashboard pages, complete these steps:

1. Select the entity you want to view the entity log for. For example, select a report or a pivot table.
2. Click **Edit**.
3. Scroll to the bottom of the page, and on the left side click **Activity Log**.

To view the entity activity log for a collection or dashboard page, complete these steps:

1. Select the collection or dashboard page you want to view the activity log for.
2. Click **More** in the top menu bar.
3. Select **Activity Log**.

The activity log displays all the changes made to the selected entity. From the log you can:

- Export the activity log to Excel by clicking the export icon.
- Edit the table’s settings by clicking on the settings icon.
- Click on an activity log row to display the change’s Log Details. You can see all the change details. For example, see who made the change, when, and what was changed.