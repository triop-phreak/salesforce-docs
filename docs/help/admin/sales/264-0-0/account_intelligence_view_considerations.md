---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91aca2f3bae8f5a85553e2585c088eb28210c8af5a42dc35346a7647cf33fccb
title: Considerations for the Account Intelligence View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/account_intelligence_view_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.account_intelligence_view_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7752b3e0879ea3f038a75a03b90fb8e4208773089a038bbaa6d01edaefb20323
description: Get the most out of the Account Intelligence view by first reviewing some important considerations.
products:
  - Sales Cloud
release: "264"
---
# Considerations for the Account Intelligence View

Get the most out of the Account Intelligence view by first reviewing some important considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_important.png)

Important Starting in Summer ’25, Activity 360 Reporting, Activity Metrics, and Activities Analytics Dashboard aren’t available unless previously set up. Additionally, data from these reporting tools that appear in other features, including Close Plan, Pipeline Inspection, and Einstein Conversation Insights isn’t available unless configured before Summer ’25. If you’re already using Activity 360 Reporting, Activity Metrics, Activities Analytics Dashboard, or related data, you can continue to do so until these tools are retired in Summer ’26. To explore email data added by Einstein Activity Capture after Summer ’25, make sure you [sync email as salesforce activity](https://help.salesforce.com/s/articleView?id=sales.eac_email_activity.htm&language=en_US) and use Salesforce Activity reports. See [Considerations for Sync Email as Activity](https://help.salesforce.com/s/articleView?id=sales.eac_email_activity_considerations.htm&type=5&language=en_US) and [Einstein Activity Capture Activity 360 Reporting, Activity Metrics, Activities Dashboard Upcoming Retirement (Summer ’26)](https://help.salesforce.com/s/articleView?id=004633781&type=1&language=en_US).

## Einstein Features and Activity Metrics

- You can see manually logged activities in the side panel without using Einstein Activity Capture.
- To see the complete timeline of your interactions with each account and to ensure your metrics are fully logged, set up Einstein Activity Capture with Activity Metrics, Activity 360 Reporting, or both.
- To see counts of recent activities in the side panel, set up Einstein Activity Capture with Activity Metrics, Activity 360 Reporting, or both. If you enable both, the counts come from Activity 360 Reporting.
- If Sync Email as Salesforce Activity is enabled, Activity 360 Reporting and Activity Metrics aren't available.

## Last Activity

The dates in the Last Activity field in the side panel and in the Last Activity or Last Activity Date column on the main Intelligence view depend on which features you enable.

- When both Einstein Activity Capture and Activity Metrics are enabled, dates come from Activity Metrics. The available Intelligence view columns are Last Activity Date and Next Activity Date.
- When Einstein Activity Capture isn’t enabled, dates come from the standard Last Activity field on the Account object. The available Intelligence view column is Last Activity. Metrics for Next Activity aren’t available.
- If Einstein Activity Capture is enabled but Activity Metrics is disabled, the Last Activity field in the side panel is hidden. Dates come from the standard Last Activity field on the Account object, and the available Intelligence view column is Last Activity. Metrics for Next Activity aren’t available.
- If you turn on Einstein Activity Capture with Activity Metrics after creating Account Intelligence views, update the view columns to reflect the Einstein metrics. Manually replace the Last Activity column in the view with the Last Activity Date column, and optionally add the Next Activity Date field to the view. Any new views you create after enabling Activity Metrics automatically have the columns derived from Activity Metrics.
    
    ![The Select Fields dialog box, with the Last Activity Date and Last Activity fields highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/accounts/sales_account_intelligence_view_select_fields.png)

## Person Accounts and Last Activity

- If you use Person Accounts, activities related to the current Person Account through Contacts are shown in the side panel. However, the Last Activity date is based only on activities that are related to the Person Account via the Account entity.

#### See Also

- [Set Up Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_setup_parent.htm&type=5&language=en_US)
- [Turn On Activity Metrics](https://help.salesforce.com/s/articleView?id=sales.aac_activity_metrics_enable.htm&type=5&language=en_US)
- [Things to Know About Activities](https://help.salesforce.com/s/articleView?id=sales.activities_supplemental.htm&type=5&language=en_US)
- [Get Started With Activity 360 Reports](https://help.salesforce.com/s/articleView?id=sales.einstein_sales_activity_reporting_quick_start.htm&type=5&language=en_US)