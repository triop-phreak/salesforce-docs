---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0231f822aef096240ad72ecdf54bc5eb3b7606fc5319b20cb8c691d8446b4426
title: Configure Tableau Next Data Alerts for Granular Consumption Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_tableau_next_data_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_tableau_next_data_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de317abcf3e3f838f1a8fa8c3e325ffdf596f8a3ef1cb012f514cc33fbe0f670
description: Configure Tableau Next data alerts to monitor granular consumption metrics and receive notifications when usage exceeds a specified threshold, spikes, or varies period over period.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Configure Tableau Next Data Alerts for Granular Consumption Metrics

Configure Tableau Next data alerts to monitor granular consumption metrics and receive notifications when usage exceeds a specified threshold, spikes, or varies period over period.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: Sandboxes and Data Cloud One companion orgs</td></tr></tbody></table>

Prerequisites:

[Install the Consumption Tagging app](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_tagging_app_install.htm&language=en_US), which contains the objects and metadata for the Consumption Analytics dashboard.

Digital Wallet provides 10 free Tableau Next Limited Consumer licenses. Which Tableau Next license you require depends on which type of alerts you want to create.

- Users who are assigned the Limited Consumer license or higher can configure email alerts.
- Users who are assigned the Consumer license or higher can configure Tableau Next agentic alerts.

For more information, see:

- Salesforce Help: [Tableau Next Permission Sets and Licenses](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&language=en_US&type=5)
- Salesforce Help: [Get Email Data Alerts for Metrics in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts_manual.htm&language=en_US&type=5)
- Salesforce Help: [Get Custom Data Alerts in Slack with Agentforce in Tableau Next or Tableau Next MCP](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_data_alerts.htm&language=en_US&type=5)

You configure alerts for the Total Consumption Over Time metric directly within the Consumption Analytics dashboard. By building alerts on this metric, you move beyond standard overall consumption card thresholds to set precise, granular triggers. You have complete flexibility to indicate alerts for specific usage types, agents, Data 360 resources, or features, as well as by consumption card, org ID, environment type, and so on. Alerts can be delivered directly via email or Slack.

You can select from these alert types to monitor your consumption.

 
| Alert Type | Description |
| --- | --- |
| Goal Alerts | Triggered based on progress toward a set goal, such as when usage is on track, off track, or when the goal is met. |
| Threshold Alerts | Triggered when usage meets defined static threshold values. |
| Unusual Change Alerts | Triggered when the alert identifies sudden spikes in usage. |
| Period-over-Period Change Alerts | Triggered based on percentage or amount changes over time. |

After you complete the prerequisites, you can configure the Tableau Next data alerts. These steps provide high-level steps for how to configure Tableau Next email data alerts for the Digital Wallet Total Consumption Over Time metric.

1. In the Digital Wallet app, select **Consumption Analytics**, then open the Total Consumption Over Time metric.
2. For Filter Metric, select which granular metrics you want to monitor and get notified about, then click **Apply**.
    
    See [TenantEnrichedUsageEvent Data Lake Object](https://help.salesforce.com/s/articleView?id=xcloud.wallet_teue_reference.htm&release=264.0.0&type=5 "The TenantEnrichedUsageEvent Data Lake Object (DLO) is an enriched version of the TenantBillingUsageEvent DLO, specifically created and optimzed for consumption reporting. In addition to capturing raw usage data, it contains standard consumption tags that provide metadata alongside billing usage to enable further slicing and dicing for more advanced insights. This DLO fuels the data provided in the Digital Wallet out-the-box-reports and dashboards, and enables you to build your own custom reports. And best of all, you can create reports directly from it, and you don’t incur any costs when building a report based on it.") for a description of the metrics you can filter on.
3. Click **Set Goals** to pre-define the thresholds.
4. Click **Manage Alerts**, then select an alert type: Goal, Threshold, Unusual Changes, or Period-Over-Period Change.
5. Select how often and when to receive alerts, then save your changes.
6. (Optional) Click **Manage Alerts** to review your alert categories or make changes.
    
    ![Active data alerts for total consumption over time with settings for daily schedule times.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-tab-next-alerts-notifications.png)
7. (Optional) View all your data alerts in Tableau Next.
    1. From the App Launcher, find and select **Tableau Next**.
    2. From the Tableau Next home page (1), select **Following** (2).
    3. Click **Manage Data Alerts** (3).
        
        ![Tableau Next home page highlighting the Home icon, Following tab, and Manage Data Alerts button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/wallet/images/wallet-tab-next-alerts-manage.png)