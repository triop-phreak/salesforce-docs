---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac08e7a956b8cfc0774d68496fc36295f29b652bd9b06fc313fd370eb5b83513
title: Defining Records and Fields for Your Datasets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/territory_planning_report_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.territory_planning_report_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 432a59acc065cb1112b8062f1b66d7389c7a82e98649e8e317c5cdf6d7cac59a
description: Identify the data that you want to include in your datasets, such as location and account ownership details. Next, you create custom report types, add fields that include the data, and set values for any default fields you want. You then create datasets in Territory Planning from reports that you run using your custom report types.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Defining Records and Fields for Your Datasets

Identify the data that you want to include in your datasets, such as location and account ownership details. Next, you create custom report types, add fields that include the data, and set values for any default fields you want. You then create datasets in Territory Planning from reports that you run using your custom report types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=sales.territory_planning_api_access.htm&amp;type=5&amp;language=en_US" target="_blank">Web Services API enabled</a></td></tr></tbody></table>

- **[Create Custom Report Types That Integrate with Sales Territories](https://help.salesforce.com/s/articleView?id=sales.territory_planning_report_types_etm.htm&release=264.0.0&type=5)**  
    Gather account and territory data in custom report types for integrating Territory Planning with Sales Territories. With that data, you create datasets from Salesforce reports that you run using your custom report types. Sales and service operations can then optimize territories and publish updated models to Sales Territories.
- **[Create Custom Report Types That Include Account Ownership or Address Details](https://help.salesforce.com/s/articleView?id=sales.territory_planning_report_types_account_address.htm&release=264.0.0&type=5)**  
    Pull together account ownership and location details in custom report types. You later create datasets in Territory Planning from reports that you run using those custom report types. Sales and service operations can then optimize territory models. Those models are then available to publish to Salesforce Maps as shape layers or export in CSV format for other territory management systems.
- **[Run Reports from Your Custom Report Types](https://help.salesforce.com/s/articleView?id=sales.territory_planning_report_types_reports.htm&release=264.0.0&type=5)**  
    Create reports that include data from the objects and their fields that you added to your custom report types. When you later import your data, you assemble your Territory Planning datasets using those reports and the data in them.