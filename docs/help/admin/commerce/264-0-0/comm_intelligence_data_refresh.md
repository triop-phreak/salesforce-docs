---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75adaf7f9e81f1f12dd369655ed325569a2d14145e876130af5bc179635bce8e
title: Refresh Intelligence Analytics Dashboard Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_intelligence_data_refresh.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_intelligence_data_refresh.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a58d564ed04f7bf92d55dc336267e7bbccb183e438e8cc8b0ecdfea40673ea4a
description: The Intelligence Analytics dashboards rely on up-to-date data by regularly refreshing the data. The refresh includes running the data transforms and updating the datasets.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Refresh Intelligence Analytics Dashboard Data

The Intelligence Analytics dashboards rely on up-to-date data by regularly refreshing the data. The refresh includes running the data transforms and updating the datasets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

The Data 360 data streams refresh hourly, updating the Commerce data model objects (DMO). The data transforms must be scheduled to process the new and updated DMO data and bring the data into CRM Analytics. You can schedule the app refresh during the installation of Intelligence Analytics.

You can manually schedule an individual data transform to run more frequently than hourly. It’s recommended to set the refresh rate to 24 hours. If you do schedule jobs individually, disable the automatic data refresh to avoid overlapping job runs.

You can change the schedule or refresh the data as needed on the app management tab. See [Change Your Intelligent App Settings](https://help.salesforce.com/s/articleView?id=analytics.update_intell_apps.htm&language=en_US).

#### See Also

- [Data 360 for B2B Commerce Assets](https://help.salesforce.com/s/articleView?id=commerce.comm_intelligence_assets.htm&release=264.0.0&type=5 "When you install the Commerce data kit in Data 360, all Data 360 assets and data mappings are created. When you install Intelligence Analytics, the data transforms run, ingesting Data 360 data and creating the CRM Analytics dashboards and components.")