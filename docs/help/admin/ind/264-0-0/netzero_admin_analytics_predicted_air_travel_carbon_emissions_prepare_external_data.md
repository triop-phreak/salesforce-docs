---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 521aa7d37bcdd6e0c74a576871715970bb5a77298a5e7a1a81028be9e4a41cb3
title: Prepare Your External Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_analytics_predicted_air_travel_carbon_emissions_prepare_external_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_predicted_air_travel_carbon_emissions_prepare_external_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e0d7a69ac1ae8db499851b3d4c439a812b990bc9bbe4c88e5606ebe8139b20d
description: The machine learning model requires external data to predict carbon emissions from air travel.
products:
  - Net Zero
release: "264"
---
# Prepare Your External Data

The machine learning model requires external data to predict carbon emissions from air travel.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Ensure that the external data that you connect to Salesforce has these features:

  
| Feature | API Name | Description |
| --- | --- | --- |
| Cost Center | CostCenter | The cost center of the employee who's traveling by air. |
| Growth Factor | GrowthFactor | A growth factor for your company with values for each employee country and cost center. |
| Traveler Base Country | EmployeeCountry | The base country of the employee who’s traveling by air. |
| Year | Year | The past years including the year that’s used to calculate baseline carbon emissions from air travel, and the future years. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/images/icon_note.png)

Note Ensure that the field names in the external data match the field names in Salesforce.