---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5dc6700b66fcec51e9df77f01e343d17e894b1eaa5b7623b88e474f6dd3a264
title: View and Access Custom Objects in Sales Cloud for Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_app_sales_view_and_access_custom_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_app_sales_view_and_access_custom_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb565c25c8a8066177baf628fa5fc1a5e80770ed1092f858b324ec26430b90bc
description: Keep your teams focused on operations by letting them create records using custom objects without switching to Salesforce. Teams can search for and manage records created from custom objects in Sales Cloud for Slack.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# View and Access Custom Objects in Sales Cloud for Slack

Keep your teams focused on operations by letting them create records using custom objects without switching to Salesforce. Teams can search for and manage records created from custom objects in Sales Cloud for Slack.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions
              </p>
              <p style="margin-bottom:0;">Available in: Slack (where approved by a workspace admin)</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7304e51">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7304e51 ">To create and access custom objects in Salesforce:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7304e51 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. To make custom objects accessible in Slack, make sure they’re searchable in Slack when you’re creating them.
    
    ![Allow search option on custom object creation page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/slack_app_sales_allow_search_custom_object.jpg)
2. To let reps create records from custom objects in Sales Cloud for Slack, in Salesforce, under Object Creation Options, select **Launch New Custom Tab Wizard after saving this custom object**.
    
    ![New custom tab wizard option on custom object creation page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/slack_apps/images/slack_app_sales_custom_tab_wizard.jpg)

#### See Also

- [Create a Custom Object in Lightning Experience](https://help.salesforce.com/s/articleView?id=platform.dev_objectcreate_task_lex.htm&type=5&language=en_US)