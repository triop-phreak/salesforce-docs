---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75ce3a7ecf83669a801b8536f114bfa41a7672039f000edbd785d061684289a3
title: Aggregate Records Using API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_household_api_setup_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_household_api_setup_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b783edf72bd9cfd4dbe04b78293157b09c246813b9f8e150bda7a4e063a52e79
description: Use Household API Setup to retrieve household details and related records, such as Financial Accounts, Financial Holdings, Assets and Liabilities, and Members with Connect API calls. You don’t have to be a Salesforce developer. Show the retrieved household details in your third-party financial planning tool when connected using financial planning integration for wealth management. Your financial planning tool analyzes the data from the Connect API to show financial data about your customers, such as financial goals, credit risk assessment, and household members.
products:
  - Financial Services
release: "264"
---
# Aggregate Records Using API

Use Household API Setup to retrieve household details and related records, such as Financial Accounts, Financial Holdings, Assets and Liabilities, and Members with Connect API calls. You don’t have to be a Salesforce developer. Show the retrieved household details in your third-party financial planning tool when connected using financial planning integration for wealth management. Your financial planning tool analyzes the data from the Connect API to show financial data about your customers, such as financial goals, credit risk assessment, and household members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

To aggregate household records, install the household API for the Wealth Management unmanaged package. The package contains the household API Retrieval Summary Definition that retrieves household details. The summary definition uses the Household Members, Household Financial Accounts, and Household Assets and Liabilities record aggregation definitions, and the fields for each object.

To aggregate records from Household Account record pages, confirm that the plans and goals feature are enabled in your Salesforce org. If you want to use the unmanaged package that shows data from the package tables in the Financial Services Cloud package, then confirm that the Financial Services Cloud package is installed in your Salesforce org. 

Record rollup definitions and household API make it easy for your financial advisors to view details from two unrelated objects by using record aggregation. A rollup definition aggregates the records of one object (for example, AssetsAndLiabilities) and associates them with the relevant record of another, unrelated object (such as Party Relationship Group).

To view a subset of records (such as assets and liabilities for one member of a party relationship group), apply filters to aggregate only the records that matter to users. 

The Data Processing Engine uses active record rollup definitions to get the aggregated records. Before continuing, enable the data pipeline and assign permissions to work with the data processing engine:

- [Enable Data Pipeline](https://help.salesforce.com/s/articleView?id=xcloud.sdp_setup_enable.htm&language=en_US)
- [User Permissions for Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.dpe_setup.htm&language=en_US)

- **[Set Up API Record Aggregation Using Household API for Wealth Management Unmanaged Package](https://help.salesforce.com/s/articleView?id=ind.fsc_household_api_setup_package.htm&release=264.0.0&type=5)**  
    Assign the Record Aggregation Access permission to users. Install and deploy the Household API for Wealth Management Unmanaged Package.
- **[API Record Aggregation Setup Using Rollup Definitions](https://help.salesforce.com/s/articleView?id=ind.fsc_household_api_setup_rollup_definitions.htm&release=264.0.0&type=5)**  
    Create a Household API using the customized rollup definitions.

#### See Also

- [Financial Services Cloud Packages](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_packages.htm&type=5&language=en_US)
- [Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.dpe_intro.htm&type=5&language=en_US)