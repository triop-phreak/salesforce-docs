---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db6e295cdbeffecff87e910068d05a9d901fcf1e4e3a016ce896da18cac8d2f6
title: Use One-Click Actions from Repeater Widgets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_repeater_widget_enable_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_repeater_widget_enable_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0cabe4d3d9cb0a8ac3b7e1bc73f28b5b3d98c40ca26540ba64d8de9ad77c6ba8
description: When you add an actionable dataset field to a text widget in a repeater widget, the text in the widget becomes a one-click action.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Use One-Click Actions from Repeater Widgets

When you add an actionable dataset field to a text widget in a repeater widget, the text in the widget becomes a one-click action. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48876e36">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48876e36 ">To create a dashboard:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48876e36 ">Create and Edit Analytics Dashboards</td>

          </tr>
        </tbody>
      </table>

1. To enable one-click actions in repeater widgets, open Analytics Studio.
2. Use the dataset editor to create a values table. Include the dataset row identifier, such as Record ID, in the list of fields.
3. Assign an action to your chosen dataset field, such as opening a Salesforce record or invoking a Visualforce page.
4. In the dashboard builder, open a lens and configure actions for the field (1) and column (2).
    
    ![Configuring a repeater action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_repeater_action_configure.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note Actions enabled on the dataset don’t carry over to the repeater widget. For actions to work in the repeater widget you must enable it on the column.
5. Then, in the dashboard builder, add the dataset field, such as Account\_Name, to a text widget inside a repeater widget.
    
    ![Adding a dataset field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_repeater_action_field.png)
    
    Now you can act directly from your dashboard. For example, create an event directly from an account.
    
    ![Repeater action example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_repeater_action.png)

#### See Also

- [Make CRM Analytics Dashboards Actionable](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_actionable.htm&release=264.0.0&type=5 "Design each dashboard so that the audience can act on what they see without leaving Salesforce.")