---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5be75f5adc2e62ad216f5c77a4b184af2daf6fe956a8401752b1f82534011f3b
title: "Design for Your Audience: Personas and the Path of Inquiry"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_dashboard_design_audience.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_design_audience.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03f0ee37f9a2969617623cf8de6984c11ecc3afebe2cc2d84f399c0fdb26fd44
description: Before you choose charts or layout, understand who uses the dashboard, what they need to do with it, and whether to structure your app around personas or tasks. Designing for a specific audience keeps a dashboard focused and prevents it from becoming a catch-all.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Design for Your Audience: Personas and the Path of Inquiry

Before you choose charts or layout, understand who uses the dashboard, what they need to do with it, and whether to structure your app around personas or tasks. Designing for a specific audience keeps a dashboard focused and prevents it from becoming a catch-all.

## Identify your personas

For each dashboard, define the people who use it.

- Their role and goals.
- The decisions they make and the questions they ask.
- Their familiarity with the data and with CRM Analytics.
- How often and on what device they view the dashboard.

## Design for the path of inquiry

Most users move through three stages. Arrange the dashboard so that each stage flows into the next.

- **Monitor.** Answer "How are we doing?" at a glance with high-level measures at the top of the dashboard.
- **Investigate.** Let users ask "Why?" by drilling into supporting charts and applying filters.
- **Act.** Point users to the next step: open a record, apply a filter, or navigate to a related dashboard.

List the audience's questions in the order they'd naturally ask them, from high-level ("How are we doing?") to specific ("Which deals are at risk?"). For each question, identify the single metric that answers it and the action it should prompt. Drop widgets that don't map to a question or an action.

## Structure the app for how people work

Organize dashboards in an app around either tasks or personas.

  
|   | Task-driven | Persona-driven |
| --- | --- | --- |
| **Grouping** | Group by the job to be done, such as pipeline review or forecast planning. | Group by audience, such as sales reps, managers, and executives. |
| **Use when** | Designing for one or two audiences. | Designing for three or more audiences. |

Choose the approach that matches how your audience navigates, and stay consistent within the app.