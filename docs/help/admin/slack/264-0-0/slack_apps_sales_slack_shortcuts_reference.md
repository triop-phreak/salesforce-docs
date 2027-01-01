---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07ad1f1533f6f7c36855b48d94e7706550b17987a7cdead048f7690f481d30ba
title: Sales Cloud for Slack Shortcut and Slash Command
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_sales_slack_shortcuts_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_slack_shortcuts_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5bb2ef4db52582048c40f925c7546004ffd224589b54af3238a71f3e159a2a3
description: These shortcuts and slash commands are available in the Sales Cloud for Slack app.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Sales Cloud for Slack Shortcut and Slash Command

These shortcuts and slash commands are available in the Sales Cloud for Slack app.

Start typing a command directly into the Slack message field. For shortcuts, you can also click the Slack shortcut menu. Copying shortcut text into the message field doesn’t activate the associated action.

If you use other Slack apps connected to Salesforce, other commands are available.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26191e47">Action</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26191e50">Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26191e53">Details</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d26191e47 ">
            <p style="margin-bottom:0;">/sales create record</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d26191e50 ">
            <p style="margin-bottom:0;">Shortcut</p>
          </td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d26191e53 ">
            <p style="margin-bottom:0;">Create a record directly in Slack. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d26191e47 ">
            <p style="margin-bottom:0;">/create a sales channel</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d26191e50 ">
            <p style="margin-bottom:0;">Shortcut</p>
          </td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d26191e53 ">Link an opportunity or account to a Slack channel. Channel members can collaborate on
            the records easily and get notifications about the records in Slack.</td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d26191e47 ">
            <p style="margin-bottom:0;">/sales-search</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d26191e50 ">
            <p style="margin-bottom:0;">Slash command</p>
          </td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d26191e53 ">
            <p>Sales Cloud for Slack can return searches on accounts, contacts, leads, and opportunities. </p>
            <p>Type the command, specify the kind of record you’re searching for, and add a search term:
              <kbd>/sales-search [object] [terms]</kbd>
            </p>
            <p>For example, type <kbd>/sales-search opportunity Very Good Coffee</kbd> to
              search all opportunities for that search term. </p>
            <p style="margin-bottom:0;">If you don’t provide the object name in your search, only contacts are searched. To open a
              search modal, type only the command without adding an object or search term.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d26191e47 ">
            <p style="margin-bottom:0;">/sales-menu</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d26191e50 ">
            <p style="margin-bottom:0;">Slash command</p>
          </td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d26191e53 ">
            <p style="margin-bottom:0;">Get a menu of common actions: Search Salesforce, View Pipeline, Start a Sales Channel, and
              Create a Record.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d26191e47 ">
            <p style="margin-bottom:0;">/sales-pipeline</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d26191e50 ">
            <p style="margin-bottom:0;">Slash command</p>
          </td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d26191e53 ">
            <p style="margin-bottom:0;">See your team’s opportunities in a pipeline view.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d26191e47 ">
            <p style="margin-bottom:0;">/sales-muted-notifications</p>
          </td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d26191e50 ">
            <p style="margin-bottom:0;">Slash command</p>
          </td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d26191e53 ">
            <p style="margin-bottom:0;">View muted notifications for yourself and for your Sales Cloud for Slack channels.</p>
          </td>

        </tr>
      </tbody>
    </table>

If you start typing a slash command and the type-ahead menu appears with no results, restart Slack desktop, or close your browser and reopen it.

#### See Also

- [_Slack Help:_Slash Commands in Slack](https://slack.com/help/articles/201259356-Slash-commands-in-Slack)