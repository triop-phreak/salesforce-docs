---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87081d8aad23492534f11b4e8bde1e7451a404d7fce41fb221a5e7561d7b5368
title: Monitor Service Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_performance.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_performance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c314dcaafe48e5d911b13448f2c66bcedfdc119598a7e29a45513b3abd0c710
description: Use Service Insights to review Service Assistant metrics and analyze how effective service plans are for your organization.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Monitor Service Assistant

Use Service Insights to review Service Assistant metrics and analyze how effective service plans are for your organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note Service Assistant isn’t supported with Agent Analytics, Observability, or Session Tracing. Metrics are provided only through Service Insights, in the Service Assistant dashboard, and only for Service Assistant for Case. The dashboard doesn’t provide metrics for Service Assistant for Messaging or Service Assistant for Voice.

- [Metrics Overview](https://help.salesforce.com/s/articleView?id=service.sp_performance.htm&release=264.0.0&type=5)
- [Set Up Service Assistant Metrics](https://help.salesforce.com/s/articleView?id=service.sp_performance.htm&release=264.0.0&type=5 "To evaluate service plan metrics, set up a Service Assistant metrics dashboard using Service Insights.")
- [Service Assistant Metrics Reference](https://help.salesforce.com/s/articleView?id=service.sp_performance.htm&release=264.0.0&type=5 "When you open the Service Assistant dashboard, the dashboard shows a general overview of several service plan KPIs for a quick look at service plan performance. To further evaluate your metrics, use the four data tabs under Data Explorer: Case, Plans, Topics, and Plan Feedback. Here are the specific metrics each tab shows.")

## Metrics Overview

Accurate and high-quality subagents help to provide effective plans for your service reps. With Service Assistant metrics data provided through Service Insights, you can identify low-performing subagents and then edit them to produce more effective service plans.

For example, one metric is obtained when your service reps use the feedback buttons in the Service Assistant component to rate the quality of the plan. The feedback data helps you identify which subagents associated with a particular issue type aren’t performing well.

Metrics are based on the subagent assigned to the record. For example, the dashboard shows how long it takes to resolve cases with plans that use a particular subagent. Metrics don’t measure the time reps spend on individual steps or how helpful individual steps are in dynamic plans. Metrics also don’t provide data on actions, such as how often actions are assigned to a step or how often they’re run.

Accessing and evaluating Service Assistant performance is completed with Service Insights, a data analytics feature that uses Data 360 and Tableau to gather and track key performance indicators (KPIs).

- Through Service Insights, you create a metrics dashboard that shows key metrics, such as case-handle time with service plans, top subagents assigned to service plans, and plan ratings.
- Through Data 360, you install the Service Planner Data Kit that initiates the flow of data from Service Assistant to its associated data model objects (DMOs) in Data Cloud. Service Insights unpacks the data in these DMOs and shows the metrics in the Service Assistant dashboard within the Service Insights App. Keep in mind that the data kit name reflects the name for the tracked metrics of service plans, not Service Assistant.

The following steps provide you with the specific Service Insights setup documentation you're required to complete for Service Assistant. Keep in mind that the installation of the Service Planner Data Kit isn’t included as part of Service Insights. We've included it here.

## Set Up Service Assistant Metrics

To evaluate service plan metrics, set up a Service Assistant metrics dashboard using Service Insights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86858e170">User Permissions
                  Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86858e170 ">To set up and use Service Insights for Service Assistant:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86858e170 ">
                  <ul>
                    <li>Customize Application</li>

                    <li>Data Cloud Admin </li>

                    <li>Data Cloud Marketing admin </li>

                    <li>Data Cloud Salesforce Connector* </li>

                    <li>Prompt Template Manager </li>

                    <li>Prompt Template User</li>

                    <li>Tableau Next Included App Business User permission set</li>

                    <li>Tableau Next Included App Manager permission set</li>

                    <li>Service Planner User permission set</li>

                  </ul>
                  <p style="margin-bottom:0;">*Requires the Draft Service Plans with Generative AI system permission enabled for
                    the permission set.</p>
                </td>

              </tr>
            </tbody>
          </table>

Before you get started, review these prerequisites.

- To view Service Assistant metrics, you must have Service Assistant set up and in use. We recommend reviewing your metrics after a few weeks’ use of Service Assistant.
- The Service Assistant metrics dashboard provides metrics for Service Assistant for Case only. It doesn’t provide metrics for Service Assistant for Messaging or Service Assistant for Voice.
- Review the Service Data Kit considerations in [Service Insights Considerations and Requirements](https://help.salesforce.com/s/articleView?id=service.service_insights_considerations.htm&type=5&language=en_US).
- You must have Data 360 provisioned and enabled.
- You have these Service features enabled. They're required for Service Insights.
    - Email Drafts
    - Email-to-Case
    - Omni-Channel
    - Skills-Based Routing
    - Surveys

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note Service Insights is powered by Data 360 and your Data 360 credits are consumed to gather all metrics.

### Start Service Insights Setup

Complete Service Insights prerequisite steps to get your Salesforce org prepared for data analytics.

1. [Create a Data Cloud Salesforce CRM connection for Service Insights](https://help.salesforce.com/s/articleView?language=en_US&id=service.service_insights_data_cloud_connect.htm&type=5).
2. [Update the Data Cloud Salesforce Connector permission set](https://help.salesforce.com/s/articleView?id=service.service_insights_update_data_cloud_connector_permission_set.htm&type=5&language=en_US).
3. [Install the Service Data Kit for Service Insights](https://help.salesforce.com/s/articleView?id=service.service_insights_install_data_kit_task.htm&type=5&language=en_US).
4. [Set up Service Data in Data 360 for Service Insights](https://help.salesforce.com/s/articleView?id=service.service_insights_setup_data_in_dc_task.htm&language=en_US&type=5).

### Deploy the Service Assistant Data Kit

Use the Service Assistant Data Kit to create data streams that initiate the flow of data from the standard Service Assistant objects to data model objects.

1. From the app launcher, enter and select **Data Cloud**.
2. From the Data Cloud app, in the menu tabs, select the **Data Streams** tab. If you don’t see the tab, click the **More** tab and then select **Data Streams**.
3. From the Data Streams page, click **New**.
4. From the New Data Stream guided setup, under connected sources, select **Salesforce CRM**.
5. From the Salesforce org dropdown, select your Salesforce org.
6. Next to the Salesforce org dropdown, select **Data Bundles**.
7. Under Custom Data Bundles, select **Service Planner**.
8. From the Edit Data Fields window, determine what fields you want included for each object. All fields are selected by default.
9. Click **Next**.
10. From the Data Streams Bundle Configuration Details window, click **Deploy**.

### Complete Service Insights Setup

Take the steps in [Install Service Insights](https://help.salesforce.com/s/articleView?id=service.service_insights_enable.htm&language=en_US&type=5).

You use a guided setup to install Service Insights and the Service Assistant metrics dashboard. In the guided setup, the Service Agent Analytics step is optional. You can choose to add analytics for the Agentforce Service Agent to show with your Service Assistant analytics. Also, in the Service Assistant Analytics step, the Service Assistant analytics data space is chosen by default. You can choose to use a different data space.

After you complete the installation, your dashboard is available in the Service Insights app.

### Access Your Metrics

1. From the app launcher, enter and select **Service Insights**.
2. From the Service Insights page menu, select **Service Assistant Analytics** and then review your metrics.

![Service Assistant dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_dashboard.png)

## Service Assistant Metrics Reference

When you open the Service Assistant dashboard, the dashboard shows a general overview of several service plan KPIs for a quick look at service plan performance. To further evaluate your metrics, use the four data tabs under Data Explorer: Case, Plans, Topics, and Plan Feedback. Here are the specific metrics each tab shows.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note In the Service Assistant dashboard, the **Topics** tab and any KPI that includes "Topic" or "Topics" refer to subagents. The dashboard isn’t updated with the current naming for subagents. Also, the dashboard doesn’t currently provide metrics for Service Assistant for Messaging or Service Assistant for Voice.

### Cases Tab

 
| KPI | CALCULATION |
| --- | --- |
| Case Trends | The number of cases over time. |
| Cases (With Plans) | The number of cases with service plans over time. |
| Cases (Without Plans) | The number of cases without service plans over time. |

### Plans Tab

 
| KPI | CALCULATION |
| --- | --- |
| Top Plan Topics | The most frequently assigned subagents within your service plans. |
| Top Topics with Started Plans | The frequently assigned subagents to service plans that are started by service reps. |
| Top Topics with Completed Plans | The most frequently assigned subagents to service plans that are completed by service reps. |

### Topics Tab

 
| KPI | CALCULATION |
| --- | --- |
| Topic Name | The name of the subagent that you want to review. |
| Plan Count | The total number of plans with an assigned subagent. |
| Plans Started (Percentage) | The total number of plans with the assigned subagent that are started by service reps. |
| Plans Completed (Percentage) | The total number of plans with the assigned subagent that are marked as closed by service reps. |
| Average Handle Time (Minutes) | The total amount of time in minutes that it takes a service rep to start and close a case that has a service plan with the assigned subagent. |
| Positive Rating (Percentage) | The percentage of service plans with the assigned subagent that have a positive rating. |
| Negative Rating (Percentage) | The percentage of service plans with the assigned subagent that have a negative rating. |
| No Rating (Percentage) | The percentage of service plans with the assigned subagent that have no rating. |

### Plan Feedback Tab

 
| KPI | CALCULATION |
| --- | --- |
| Plan Feedback Ratings | The total number of plans with feedback ratings. |
| Top Topics with Positive Ratings | The total number of plans with positive feedback ratings. |
| Top Topics with Negative Ratings | The total number of plans with negative feedback ratings. |