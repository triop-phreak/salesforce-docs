---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 274da78255629a56059194a979a9950dd135842a11ff5affd096e46e7b0d77bd
title: Viewing Your Team's Pipeline in Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_sales_view_your_team_s_pipeline_in_slack.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_view_your_team_s_pipeline_in_slack.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a839c8b9a64710927338e9243179e34c330e435e04c46840bd669e472c5dcefa
description: View all your team’s opportunities using the pipeline view. Filter by list view and record type to see only what you need. Choose how opportunities are grouped so you can quickly create and view opportunities within a group.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Viewing Your Team's Pipeline in Slack

View all your team’s opportunities using the pipeline view. Filter by list view and record type to see only what you need. Choose how opportunities are grouped so you can quickly create and view opportunities within a group.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26458e36">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26458e36 ">To edit in a Kanban view:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26458e36 ">
            <p>Manage Public List Views </p>
            <p style="margin-bottom:0;">AND</p>
            <p style="margin-bottom:0;">Edit on Opportunity</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26458e36 ">To view opportunities using Sales Cloud for Slack:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26458e36 ">Read on Opportunity</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26458e36 ">To edit opportunities using Sales Cloud for Slack:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26458e36 ">EDIT on Opportunity</td>

        </tr>
      </tbody>
    </table>

To open the pipeline, enter the slash command/sales-pipeline.

## Filter the Pipeline

Your pipeline shows opportunities by record type and list view. Open the filters to change what’s shown.

When you filter by list view, you see only the opportunities that fit the criteria of the list view. When you filter by record type, you see the opportunities of a particular record type. Use both filters to further narrow your criteria.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_note.png)

Note You can see up to 90 opportunity groups in the pipeline. If you select a combination of record type and list view that has more than 90 groups, view the full list in Salesforce or refine your filters.

## Group and Sort the Pipeline

Opportunities are summarized and grouped based on the Kanban list view settings To change how your opportunities are shown in Slack, go to your list view Kanban settings in Salesforce and edit the Summarize By and Group By fields. Your changes are reflected in Slack when you close and reopen the pipeline.

#### See Also

- [Set Up a Kanban View](https://help.salesforce.com/s/articleView?id=xcloud.kanban_configuration.htm&type=5&language=en_US)
- [Create or Clone a List View in Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.customviews_lex.htm&type=5&language=en_US)