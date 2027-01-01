---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e0a2446fa5f48060bdb7250c05db20bbbedfe79ccfab7ccbe2e840428640a0a
title: Create a Data Share Target to Connect with Databricks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_data_share_target_databricks.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_data_share_target_databricks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7cd8ee9fa8228fcb0d631eeeeb87a870400667beab61c734a967a626093f0b60
description: To establish connectivity with a Databricks account, create a data share target in Data 360.
products:
  - Data 360
release: "264"
---
# Create a Data Share Target to Connect with Databricks

To establish connectivity with a Databricks account, create a data share target in Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

1. In Data Cloud, on the Data Shares Target tab, click **New**.
2. Select Databricks as the target, and click **Next**.
3. Enter the name of the data share target. Data Cloud populates the API name, but you can use a different one.
4. Copy and share the Core Tenant ID and Tenant Endpoint details with your Databricks admin. The Databricks admin [creates a connection in Databricks](https://docs.databricks.com/aws/en/query-federation/salesforce-data-cloud-file-sharing) to generate Databricks Account URL and Connection URL.
5. Enter the Databricks Account URL and Connection URL received from your Databricks admin and click **Save**.