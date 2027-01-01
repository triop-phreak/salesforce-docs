---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6bffe40b5c7f564695286f8ff709bc59f42939b9dacf386890be6be4dacb260
title: Take Control of Your Experience with CRM Analytics Custom Actions Menus
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_explorer_consume_custom_action_menus.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_explorer_consume_custom_action_menus.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9091b33c012f7a473430fe1412f34e63f334241125351018946cb3cb65495567
description: CRM Analytics custom actions menus in charts and tables let you take advantage of Salesforce actions. With action menus, you can post to Chatter, create an event or opportunity, update a record, or open a Salesforce record directly.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Take Control of Your Experience with CRM Analytics Custom Actions Menus

CRM Analytics custom actions menus in charts and tables let you take advantage of Salesforce actions. With action menus, you can post to Chatter, create an event or opportunity, update a record, or open a Salesforce record directly.

With custom actions menus, you can use quick actions that were added to Salesforce objects—directly from CRM Analytics dashboards and lenses. You can also open records from Salesforce or elsewhere on the Web through the menus.

![custom action menu with Chatter actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_explorer_action_menu2.png)

You can access actions menus from these parts of charts and tables in CRM Analytics:

- Value labels on charts (such as Opportunity for Pearson in the preceding image).
    
    ![custom action menu value label](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_explorer_custom_menu_value_label.png)

- Legend value labels in table cells.
    
    ![Custom Action Menu Legend Value](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_explorer_custom_menu_legend_value.png)

- Values in table cells.
    
    ![Custom Action Menu Table Cell Value](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_explorer_custom_menu_table_cell_value.png)

Hover over the labels to see if an actions menu is available. Click the value, cell, or legend to see the menu’s contents, and then select an action or open a record. Records open in new Lightning Experience tabs unless your admin sets them to open in new browser tabs.

For dimensions in lenses and dashboards, you can use the Actions menu in the lens to set how one-click actions behave on a table’s dataset fields. For more efficiency, you can select the record action you want to invoke for all records in a dimension column. Or, for greater flexibility, you can choose to view all available one-click actions when you click a column’s records.

For example, imagine that you want to update opportunity records when you click the Opportunity Name field in the Opportunities dataset. After your Salesforce admin has configured actions for this field, open the Opportunities dataset.

1. With Opportunity Name selected in the table mode, in the Column Properties panel, scroll to the Actions section.
2. Select **Set up one-click actions**.
3. Enable **Select an Action**. Alternatively, to view all available actions when you click an opportunity name, select **Open Actions Menu**
4. From the Salesforce Actions list, select **Update Opportunity**.

Optionally set a hyperlink color for the Opportunity Name field.

![One-click action menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/one_click_action_menu.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Custom actions menus and one-click actions are only supported on a dimension when its field name matches its projected name in the custom query.

To learn more, see [Enable Actions for CRM Analytics Lenses and Dashboards](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboards_actions_help.htm&release=264.0.0&type=5 "Let users take action on insights directly from CRM Analytics. Add actions to charts and tables in lenses and dashboards.")