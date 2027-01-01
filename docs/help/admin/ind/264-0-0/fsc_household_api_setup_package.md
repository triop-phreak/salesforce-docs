---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b424e21a3799a5eca25c579fa9e47d3c6b925b8f0df6d5ea402ef6410f66763
title: Set Up API Record Aggregation Using Household API for Wealth Management Unmanaged Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_household_api_setup_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_household_api_setup_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ff99c91aa0b718d3b1fafb2fe7d2484fe5aee1aa94d313d9797611b1da0a0c5
description: Assign the Record Aggregation Access permission to users. Install and deploy the Household API for Wealth Management Unmanaged Package.
products:
  - Financial Services
release: "264"
---
# Set Up API Record Aggregation Using Household API for Wealth Management Unmanaged Package

Assign the Record Aggregation Access permission to users. Install and deploy the Household API for Wealth Management Unmanaged Package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note The Financial Services Cloud managed package must be installed and a person account enabled in Salesforce before you can complete these steps.

The Household API for Wealth Management Unmanaged Package installs the household API Retrieval Summary Definition that retrieves details about a household. These aggregation definitions retrieve all members where the household is their primary household, including their financial accounts, assets, financial holdings, and liabilities associated with the household. The aggregation definitions reference the standard and custom fields on these objects: Account, AccountContactRelation, FinServ\_FinancialAccount\_\_c, FinServ\_AssetsAndLiabilities\_\_c objects, and FinServ\_\_FinancialHolding\_\_c.

In Household API Setup, HouseholdAPIForWealthManagement API configures the financial details and members of a household. Four Rollup Definitions are available to configure:

- Financial holdings for members of a household
- Financial accounts for members of a household
- Assets and liabilities for members of a household
- Members of a household

- **[Assign Household API Permissions](https://help.salesforce.com/s/articleView?id=ind.fsc_household_api_setup_assign_perm.htm&release=264.0.0&type=5)**  
    Confirm that Record Aggregation Access permission is assigned to users.
- **[Install and Deploy the Household API for Wealth Management Unmanaged Package](https://help.salesforce.com/s/articleView?id=ind.fsc_household_api_setup_install_package.htm&release=264.0.0&type=5)**  
    Install the Household API for Wealth Management unmanaged package to access the Household API Retrieval Summary Definition that retrieves details about a household.
- **[Generate the Data Processing Engine Definition for Record Aggregation Using Household API for Wealth Management Unmanaged Package](https://help.salesforce.com/s/articleView?id=ind.fsc_household_api_setup_generate_dpe_.htm&release=264.0.0&type=5)**  
    Make a REST API request to generate the Data Processing Engine definition that aggregates the records.
- **[Add the Installed Record Rollup Definitions to the Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.fsc_household_api_setup_installed_definitions_dpe.htm&release=264.0.0&type=5)**  
    Add the installed record rollup definitions to a schedule-triggered flow. The Data Processing Engine uses with active record rollup definitions to get the aggregated records. To ensure that any recent updates are accounted for, add the installed record rollup definitions to the schedule-triggered flows and run the active record rollup definitions periodically.
- **[Confirm Household API Using the Installed Aggregation Definitions](https://help.salesforce.com/s/articleView?id=ind.fsc_household_api_setup_confirm_api.htm&release=264.0.0&type=5)**  
    Create a Household API using the installed aggregation definitions.
- **[Retrieve Aggregated Results for HouseholdAPIForWealthManagement Retrieval Summary Definition](https://help.salesforce.com/s/articleView?id=ind.fsc_household_api_setup_retrieve_results.htm&release=264.0.0&type=5)**  
    Make a GET REST API request to retrieve aggregate records.

#### See Also

- [Groups and Households (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_work_with_groups.htm&release=264.0.0&type=5 "Groups (Householding) gives you the flexibility to organize your customers in ways that are meaningful to you.")
- [Group Membership and Households](https://help.salesforce.com/s/articleView?id=ind.group_membership.htm&type=5&language=en_US)
- [Financial Services Cloud Packages](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_packages.htm&type=5&language=en_US)