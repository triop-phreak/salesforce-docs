---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d5b96d86d08627c6cb1a15c6341f6b057d0250895e0fb2cda771e6e86ab1717
title: Considerations for Storing Sales Engagement Data in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_considerations_sales_engagements_data_360.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_considerations_sales_engagements_data_360.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9b5b143d3924fde435c418b0a52215fe3d33acaf27f7a62ecbce1812e09a124
description: Store Sales Engagement data in Data 360 to retain a longer-term history of email activity and engagement data for reporting and cross-cloud use cases. For example, create reports on historical email opens or personalize marketing and sales campaigns based on engagement with sales emails.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Storing Sales Engagement Data in Data 360

Store Sales Engagement data in Data 360 to retain a longer-term history of email activity and engagement data for reporting and cross-cloud use cases. For example, create reports on historical email opens or personalize marketing and sales campaigns based on engagement with sales emails.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

Before you set up the Data 360 connection, review these considerations.

- Storing and processing Sales Engagement data in Data 360 consumes Data 360 credits. Review Data 360 billable usage types to understand how ingestion, storage, and processing affect credit consumption.
- The Data 360 integration doesn't provide real-time synchronization. It can take some time for the engagement data to be ingested and become available.
- For workflows that require immediate action, such as cadence automations triggered by an email open or link click, Sales Engagement continues to support the applicable near-real-time product experiences.
- Sales Engagement stores recent engagement data to support activity timelines, cadence steps, automations, and engagement metrics. Data 360 stores the full history of raw engagement data from the time that you turn on the integration.
- Sales Engagement doesn't automatically sync every related Salesforce object to Data 360. Raw engagement data includes information about related Salesforce records, such as leads, contacts, cadences, and email messages.
- Changes to Sales Engagement data are reflected in related Salesforce records. For example:
    - When a lead converts to a contact, historical engagement data is associated with the contact.
    - When leads or contacts merge, we move engagement data associated with the duplicate record to the primary record.
    - When you delete customer data in response to privacy requests, separately delete the associated engagement data from Data 360.

#### See Also

- [Configure Data 360 Storage for Sales Email Engagement Data](https://help.salesforce.com/s/articleView?id=sales.hvs_setup_configure_data_cloud_storage_engagement_data.htm&release=264.0.0&type=5)