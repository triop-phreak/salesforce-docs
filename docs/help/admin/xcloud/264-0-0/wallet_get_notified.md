---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a36e5578dc41038d0e0058379c2108ddfaee26df21bc8e7e5244edcaab78e480
title: Get Notified When You Cross Usage Thresholds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_get_notified.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_get_notified.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4dd31acf1c81875b5ebb565314f76d9b24ec0e662d033084f091dcbe6071273
description: Digital Wallet provides several flow templates that offer solutions for proactively managing your org’s resources by notifying stakeholders when specific utilization thresholds are reached. Instead of manually monitoring usage, you can establish automated guardrails by using flows to flag critical milestones, such as 80% consumption or 95% license allocation.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Get Notified When You Cross Usage Thresholds

Digital Wallet provides several flow templates that offer solutions for proactively managing your org’s resources by notifying stakeholders when specific utilization thresholds are reached. Instead of manually monitoring usage, you can establish automated guardrails by using flows to flag critical milestones, such as 80% consumption or 95% license allocation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## How Alerts Work

Digital Wallet provides pre-built flow templates that you customize and activate to monitor your thresholds. After these flows are activated, they automatically check your usage metrics and send notifications when thresholds are crossed.

## What You Can Be Alerted About

Digital Wallet leverages Flow Builder to provide a common and flexible alerts and notifications framework. Individual Digital Wallet features determine the exact conditions and categories that can trigger an alert. By using the provided templates, you can customize what to be alerted about, and the threshold tiers that trigger alerts and notifications.

For example:

- An org has used 80% of its Flex Credits.
- You’ve assigned 90% of your Salesforce user licenses.
- Credits consumed for all consumption cards has exceeded 70%.
- You’ve crossed 80% of your Platform Data Storage allocation.

## How Alerts Are Delivered

Digital Wallet alerts use standard Salesforce notification channels, including in-app notifications, email, and Slack. The channels available for a given alert depend on the feature and on your org's notification delivery settings.

## Who Receives Alert Notifications

By default, notifications go to users who are assigned the out-of-the-box **System Administrator** profile. Consider which stakeholders in your organization need visibility into different types of usage alerts.

- Department managers can monitor consumption alerts to make sure they have plenty of Flex Credits available.
- Finance and procurement teams can use license utilization alerts to plan renewal budgets and prevent last-minute purchasing. Department heads can receive alerts specific to their team's license allocation to right-size their user base.
- IT managers and admins benefit from threshold alerts to avoid service disruptions and manage capacity planning.
- Revenue Operations teams can use license alerts to identify unused seats and optimize costs.

You can change recipients on a per-feature basis, for example, by sending alerts to the members of a public group, a specific permission set, or a profile.

For organizations with multiple business units or product lines, you can create separate alert flows tailored to each group, ensuring teams receive only the notifications relevant to their specific consumption-based features and licenses they care about.

- **[Manage Consumption Threshold Alerts and Notifications](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_alerts_manage.htm&release=264.0.0&type=5)**  
    Configure Digital Wallet Consumption Threshold Alerts flow to get a usage notification when your org’s usage exceeds specified thresholds.
- **[Configure Tableau Next Data Alerts for Granular Consumption Metrics](https://help.salesforce.com/s/articleView?id=xcloud.wallet_tableau_next_data_alerts.htm&release=264.0.0&type=5)**  
    Configure Tableau Next data alerts to monitor granular consumption metrics and receive notifications when usage exceeds a specified threshold, spikes, or varies period over period.
- **[Manage License Utilization Threshold Alerts and Notifications](https://help.salesforce.com/s/articleView?id=xcloud.wallet_license_utilization_alerts_manage.htm&release=264.0.0&type=5)**  
    Create License Utilization alerts and notifications by using the provided templates. The templates make it easy to indicate the licenses to monitor and who to notify when the thresholds are met.
- **[Manage Product Limits Threshold Alerts and Notifications](https://help.salesforce.com/s/articleView?id=xcloud.wallet_product_limits_alerts_manage.htm&release=264.0.0&type=5)**  
    Create a scheduled flow to create alerts and notify specific users when Product Limits utilization crosses specified thresholds.

#### See Also

- [_Object Reference_: TenantConsumptionAlert](https://developer.salesforce.com/docs/atlas.en-us.sfFieldRef.meta/sfFieldRef/salesforce_field_reference_TenantConsumptionAlert.htm)
- [_Apex Reference_: sfdw namespace](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_sfdw.htm)
- [_Actions Developer Guide_: Digital Wallet Actions](https://developer.salesforce.com/docs/atlas.en-us.api_action.meta/api_action/actions_obj_digital_wallet.htm)
- [_Salesforce Help_: Digital Wallet Actions](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_wallet.htm&language=en_US)