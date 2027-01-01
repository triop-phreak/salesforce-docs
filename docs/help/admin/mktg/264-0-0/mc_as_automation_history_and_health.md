---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48eb560ee56f7028fe8ca6537a1e28718b0b1796252c4b3d3310b86971aad177
title: Automation History and Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_automation_history_and_health.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_automation_history_and_health.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3168a05b959bd409b072f509b4af492b2109968aa3e478c02c52bc2d7da2d6f6
description: In Automation Studio, you can view your automations over time and improve overall automation health using the automation history dashboard. You can also evaluate your automations by downloading your automation history as a CSV file.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Automation History and Health

In Automation Studio, you can view your automations over time and improve overall automation health using the automation history dashboard. You can also evaluate your automations by downloading your automation history as a CSV file.

Here are some ways that you can improve automation health:

- Identify automations with a low success rate. Investigate and resolve errors that occur in these automations using the \_AutomationInstance and\_AutomationActivityInstance data views.
- Identify automations with a high skip count. Consider modifying the automation schedule so that the automation has time to complete before attempting to run again.
- Identify automations with relatively high run counts. Consider combining these automations to improve efficiency.

- **[Get Automation History](https://help.salesforce.com/s/articleView?id=mktg.mc_as_automation_history_dashboard.htm&release=264.0.0&type=5)**  
    Monitor and enhance automation performance with the History dashboard in Automation Studio. View run frequency, success rates, errors, and skipped automatons. You can also identify automations that overlap and could negatively impact run times. The dashboard is updated daily and loads the latest data each time you access it.
- **[Download Automation History as CSV File](https://help.salesforce.com/s/articleView?id=mktg.mc_as_automation_history_health.htm&release=264.0.0&type=5)**  
    Evaluate your automations over time by downloading your automation history as a CSV file. Improve automation health by reviewing each automation’s success rate and identifying automations with high skip or error counts.

#### See Also

- [Data View: Automation Instance](https://help.salesforce.com/s/articleView?id=mktg.mc_as_data_view_automation_instance.htm&release=264.0.0&type=5 "Get a big-picture view of all automations within a tenant, and improve the efficiency and success rate of your automations by reviewing automation health. Query the _AutomationInstance data view in Automation Studio to prevent failures by identifying long-running processes, and fix failed automations by addressing the cause of failure.")
- [Data View: Automation Activity Instance](https://help.salesforce.com/s/articleView?id=mktg.mc_as_data_view_automation_activity_instance.htm&release=264.0.0&type=5 "Improve the efficiency and success rate of your automations by reviewing automation activity health. Query the _AutomationActivityInstance data view in Automation Studio to prevent failures by identifying activities that often fail or run long.")
- [Automation Studio Errors](https://help.salesforce.com/s/articleView?id=mktg.mc_as_automation_studio_errors.htm&release=264.0.0&type=5 "Find out what Automation Studio error messages mean and how to resolve them. After applying the suggested action, run the activity or automation again to make sure that the error was addressed.")