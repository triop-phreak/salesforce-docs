---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca5df9fc148c970791e94479c1947fcf2f89037ffc90dbf8e26c9a0b848e1bfb
title: Workload and Intelligent Forecast Glossary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_history_and_forecast_glossary.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_history_and_forecast_glossary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1df4d12c0e29937c5b97b119a5c616887f010450093c5506644fe896cbbeac5
description: To better understand the data used in workloads and intelligent forecasts, refer to this glossary as you complete setup and review forecast results.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Workload and Intelligent Forecast Glossary

To better understand the data used in workloads and intelligent forecasts, refer to this glossary as you complete setup and review forecast results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the Salesforce user interfaces, editions, and add-ons that support Workforce Management and Quality Management">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27573e58">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27573e58 ">To create, view, and adjust a workload or intelligent forecast:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27573e58 ">Workforce Engagement Analyst AND Workforce Engagement Planner</td>

        </tr>
      </tbody>
    </table>

 
| Term | Definition |
| --- | --- |
| Workload History | An aggregation of your historical omni-channel data. Use a workload to review past work volume trends or as the foundation for building an intelligent forecast. |
| Service Territory | Represents the location of your contact center. You select a service territory when you create a workload. If you then create a forecast or capacity plan, it references that service territory and determines the time zone used for the data. |
| Intelligent Forecast | A prediction of your future workload volume based on your workload’s historical data. |
| Channel | A dimension used to group workload data. Supported values include case, chat transcript, messaging session, voice call, or a custom object in your org. To select chat, messaging, or voice call, you must have the corresponding license for these standard objects. |
| Skill | A skill that an agent needs to complete the job. Skill is a dimension used to group workload data. During workload history setup, you can map a standard or custom picklist field to Skill. |
| Queue | In an Omni-Channel queue-based routing workflow, a queue lets you prioritize, distribute, and assign records to teams of agents who share workloads. When creating a workload, you select which queues to include, and you can filter your dashboard views by queue. |
| Average Handle Time | The average length of time it takes for a customer and agent interaction, by job profile. |
| Interval | The time increment used to view workload and forecast data. Data is aggregated at the hourly level. In the dashboard Graph View, you can toggle between hourly, daily, weekly, or monthly intervals to visualize the data at different time scales. |
| Agent Work | In an Omni-Channel workflow, Agent Work represents a work assignment routed to an agent. When creating a workload, you can filter data based on Agent Work fields, such as Status, Created Date, or Accept Date, and select an Agent Work date and time field to use for data aggregation. |