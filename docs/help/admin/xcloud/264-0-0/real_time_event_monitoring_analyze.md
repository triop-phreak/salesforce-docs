---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3defaedcf75314b5325525b37f68129fd88bb1e1cae8ed60636ddf11295f4673
title: Salesforce Platform Events Connector (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/real_time_event_monitoring_analyze.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.real_time_event_monitoring_analyze.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfd47feccb5f70d0d06d2e37173f24b74b136aba3cd21ae790280ac501b14266
description: The Salesforce Platform Event Connector lets organizations easily stream event data from Salesforce Real-Time Event Monitoring to Data 360. This helps analyze user patterns for proactive security and meeting compliance needs.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Salesforce Platform Events Connector (Beta)

The Salesforce Platform Event Connector lets organizations easily stream event data from Salesforce Real-Time Event Monitoring to Data 360. This helps analyze user patterns for proactive security and meeting compliance needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited.</strong></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note

Streaming new events to Data 360 can consume Data 360 streaming and storage credits. To understand how Data 360 credits are consumed, refer to [Data 360 Billable Usage Types](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&language=en_US)

To gain actionable insights into user behavior, ensure security compliance, and detect potential threats, organizations need quick visibility into their Salesforce event data. While Salesforce Event Monitoring generates a wealth of event data, many businesses struggle to integrate this information with advanced analytics platforms to fully use it for comprehensive insights.

Salesforce’s Event Monitoring improves data security by enabling organizations to analyze key events such as logins, logouts, API calls, and report exports, and so on. These insights help identify suspicious behavior and security threats, empowering teams to act swiftly to reduce breaches and unauthorized access.

However, customers are looking for advanced analytics to interpret fragmented user patterns and process event data effectively. By combining Event Monitoring with Data 360, powerful tools like Calculated Insights, Dashboards, Reports, and so on, organizations can gain deeper insights, act on risks faster, and achieve enhanced security and compliance

## Example Use Cases

## Improved Security

Act on security risks in real time with Data 360 insights and flows, reducing data breaches and unauthorized access.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example

Stream login events from CRM orgs into Data 360. Use Data 360 tools like Insights, Reports and Dashboards to identify any unusual patterns in login attempts

## Enhanced Compliance

Retain event detail for long-term to help meet regulatory requirements, thus reducing the risk of fines or legal issues.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_example.png)

Example

Retain report event data for seven years for audit and compliance purposes. Delete stored events after ‌compliance has been met.