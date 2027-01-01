---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4b780e797bf5df52510c013945536883fd2c82edf9fb672e2b85066f881c62d
title: Make CRM Analytics Dashboards Actionable
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_actionable.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_actionable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95887678969b935aa9efb4bae2da04f705ef02a5ae97294139ac68478d71d141
description: Design each dashboard so that the audience can act on what they see without leaving Salesforce.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Make CRM Analytics Dashboards Actionable

Design each dashboard so that the audience can act on what they see without leaving Salesforce.

Make each action map to a step in the monitor-investigate-act flow. See [Design for Your Audience: Personas and the Path of Inquiry](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_design_audience.htm&release=264.0.0&type=5 "Before you choose charts or layout, understand who uses the dashboard, what they need to do with it, and whether to structure your app around personas or tasks. Designing for a specific audience keeps a dashboard focused and prevents it from becoming a catch-all.").

- Add actions to table rows and charts so that users can update a record, such as an opportunity stage, in context.
- Add action buttons to start a Salesforce flow, run a mass action, or go to a destination.
- Link table rows to the related account, opportunity, or case record.

For example, on an opportunity dashboard, add a table action that updates the Stage field directly from a row instead of requiring the user to leave the dashboard, or add an action button that starts a flow to schedule a follow-up task.

#### See Also

- [Create Interactions with Clicks](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_create_interactions_bindings.htm&release=264.0.0&type=5 "Interactions, previously called bindings, are the most powerful way to specify relationships between different queries on your dashboard. Creating the right syntax for an interaction can be complex. With the Advanced Interaction Editor, create, edit, and preview your interactions with clicks.")
- [Use One-Click Actions from Repeater Widgets](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_repeater_widget_enable_actions.htm&release=264.0.0&type=5 "When you add an actionable dataset field to a text widget in a repeater widget, the text in the widget becomes a one-click action. ")
- [Configure Mass Quick Actions on Multiple Salesforce Records from CRM Analytics Dashboards](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboards_configure_mass_actions.htm&release=264.0.0&type=5 "Sometimes users want to perform the same quick action on a list of records. With CRM Analytics mass actions, users can save time by performing a quick action on up to 100 records at once from a step in CRM Analytics.")