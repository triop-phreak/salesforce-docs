---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2aeb704fd2bb25e8b96bbc02adc7e52212545bb38bf23fd00bf6eca2c14cca5f
title: Integrate Data 360 with Unified Health Scoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_unified_health_scoring_cdp.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_unified_health_scoring_cdp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7ead83f7758ac40566c633bced4c7ee3749c345a2e752210d20c9710624b766
description: While Unified Health Scoring can display a patient’s score information and historical score trends in a user-friendly interface, it doesn’t calculate those scores for you. Use Data 360 to aggregate a patient’s related records and derive the required scores.
products:
  - Health
release: "264"
---
# Integrate Data 360 with Unified Health Scoring

While Unified Health Scoring can display a patient’s score information and historical score trends in a user-friendly interface, it doesn’t calculate those scores for you. Use Data 360 to aggregate a patient’s related records and derive the required scores.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note You can use Unified Health Score without using Data 360, but you have to provide a custom solution that derives scores and imports those scores into the Health Score object.

Data 360 uses data streams to pull information from Health Cloud and store that information in custom data model objects. You can then use Calculated Insights in Data 360 to aggregate that information and derive scores. And finally, use the Score Synchronization API to retrieve those scores from Data 360 and insert them into Health Cloud. But we’ll talk about that last part later.

1. **[Connect Your Health Cloud and Data 360 Orgs](https://help.salesforce.com/s/articleView?id=ind.admin_unified_health_scoring_cdp_connector.htm&release=264.0.0&type=5)**  
    To get started with your Data 360 integration, set up a Data 360 instance. Then, use the Salesforce CRM connector to connect Data 360 to Health Cloud.
2. **[Configure Permissions for Data 360](https://help.salesforce.com/s/articleView?id=ind.admin_unified_health_scoring_cdp_permission_set.htm&release=264.0.0&type=5)**  
    Configure the Data Cloud Salesforce Connector Integration permission set so that Data 360 can access your Health Cloud data.
3. **[Set Up Data Streams and Custom Data Model Objects Manually](https://help.salesforce.com/s/articleView?id=ind.admin_unified_health_scoring_cdp_set_up_data_streams.htm&release=264.0.0&type=5)**  
    If the Unified Health Scoring data kit doesn’t have a data stream you need, or if you’d prefer not to use the data kit, you can configure your own data streams and custom data model objects manually.
4. **[Set Up Calculated Insights](https://help.salesforce.com/s/articleView?id=ind.admin_unified_health_scoring_cdp_calculated_insights.htm&release=264.0.0&type=5)**  
    Calculated insights use the data stored in data model objects to run aggregates and derive scores. You can use either SQL queries or the Calculated Insights Builder to configure the score derivation logic.

#### See Also

- [_Customer Data Platform_: Build a Customer Data Platform with Customer Data Platform](https://help.salesforce.com/s/articleView?id=data.c360_a_customer360_lm.htm&type=5&language=en_US)