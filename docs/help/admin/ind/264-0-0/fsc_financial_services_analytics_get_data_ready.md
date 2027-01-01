---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e5f8d09f64e026d3454364e3d2c5b15bd871198fb8c2bf342f9da9ee1250b90
title: Get Your Data Ready to Create CRM Analytics for Financial Services Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_financial_services_analytics_get_data_ready.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_get_data_ready.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c4b3a2d1d0b4d41c27b3946901547b4a56e0c72e33a85ab1d3771f1b819751e
description: Data in your org has to meet specific requirements before you can create Analytics for Wealth Management, Analytics for Insurance, and Wealth Starter Analytics. Creating Consumer Banking Starter Analytics doesn’t require any additional data settings.
products:
  - Financial Services
release: "264"
---
# Get Your Data Ready to Create CRM Analytics for Financial Services Apps

Data in your org has to meet specific requirements before you can create Analytics for Wealth Management, Analytics for Insurance, and Wealth Starter Analytics. Creating Consumer Banking Starter Analytics doesn’t require any additional data settings.

CRM Analytics checks your org’s data to be sure it meets minimum requirements before creating an app from a template. If it doesn’t, you see a message describing what to fix. Here’s the data required in your org to be sure you can create an app from the template you want to use.

## Analytics for Wealth Management Data Requirements

Your org must have at least one record in each of the following objects to create Analytics for Wealth Management:

- Account
- Campaign
- Event
- FinancialAccount
- FinancialAccountTransaction
- FinancialGoal
- Lead
- LeadHistory
- Opportunity
- OpportunityHistory
- Task

The configuration wizard gives you the option of including lead history in dashboards. If you want to be able to do that, enable lead history in the Lead object.

For earnings and fees metrics to appear in relevant dashboards, you have to import data from an external source. See [Import Earnings and Fees Data to CRM Analytics for Financial Services Apps](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_get_data_ready_external_fees.htm&release=264.0.0&type=5 "Follow these steps to add data about earnings and fees from an external source to the Analytics for Wealth Management and Analytics for Insurance apps."). For quotas metrics to appear in relevant dashboards, you also have to import data from an external source. See [Import Quotas Data to the Analytics for Wealth Management App](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_get_data_ready_external_quotas.htm&release=264.0.0&type=5 "Follow these steps to add quotas data from an external source to the Analytics for Wealth Management app.")

## Analytics for Insurance Data Requirements

Your org must have at least one record in each of these objects.

- Insurance Policy
- Insurance Policy Coverage
- Account
- Event
- Lead
- Producer
- Opportunity
- Product
- Task

In addition, for earnings and fees metrics to appear in relevant dashboards, you have to import data from an external source. See [Import Earnings and Fees Data to CRM Analytics for Financial Services Apps](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_get_data_ready_external_fees.htm&release=264.0.0&type=5 "Follow these steps to add data about earnings and fees from an external source to the Analytics for Wealth Management and Analytics for Insurance apps.").

For orgs with Experience Cloud only:

- Data about agencies is stored on the Accounts object with a record type Business Account.
- Data about agents is stored in the Contacts field on the Business Account object. Enable agents as Partner Users so they can access Analytics for Insurance through Communities.
- Data about agent managers is stored in the Contacts on the Business Account object. Enable agent managers as Partner Users and assign them the Partner User Manager user role so they can access Analytics for Insurance through Communities.
- Data about sales managers is stored on the User object and make sales managers owners for the Business Accounts (agencies) object.
- The Producer object must include a Contact Lookup field with information about agents and an Account Lookup field with information about agents’ agency. Leaderboards in the app’s sales manager dashboards consume data from these fields.

Optionally, enable CRM Analytics for Communities if you want to give partners access to Analytics for Insurance:

- Assign users the Insurance Community User permission set. See [Grant Users Access to the Portal](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_insurance_admin_portal_grant_access.htm?search_text=insurance%20community).
- Enable CRM Analytics for Communities. See [Enable CRM Analytics for Communities](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_communities_enable.htm&type=5&language=en_US).

## Wealth Starter Analytics Data Requirements

To create an app from the Wealth Starter Analytics template, the User object in your org must include a custom field of type Text, with the following attributes:

- Field Label: FSC\_WavePermissions
- Field Name: FSC\_WavePermissions
- API name: FSC\_WavePermissions\_\_c

In addition, to access app datasets, set your org’s data security as follows:

- Make sure that you own the records you want to access. For example, for data in the Campaign Member dataset, you must own a campaign to see its campaign members.
- Set the value of the User object FSC\_WavePermissions\_\_c field to View All. Be sure to capitalize _View All_. Log out of CRM Analytics and log back in to enable the setting.

- **[Import Earnings and Fees Data to CRM Analytics for Financial Services Apps](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_get_data_ready_external_fees.htm&release=264.0.0&type=5)**  
    Follow these steps to add data about earnings and fees from an external source to the Analytics for Wealth Management and Analytics for Insurance apps.
- **[Analytics for Wealth Management Example Earnings and Fees .CSV File](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_get_data_ready_example_csv.htm&release=264.0.0&type=5)**  
    Here’s an example of the .CSV file you create to update the Analytics for Wealth Management and Analytics for Insurance earnings and fees datasets.
- **[Import Quotas Data to the Analytics for Wealth Management App](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_get_data_ready_external_quotas.htm&release=264.0.0&type=5)**  
    Follow these steps to add quotas data from an external source to the Analytics for Wealth Management app.
- **[Analytics for Wealth Management Example Quota .CSV File](https://help.salesforce.com/s/articleView?id=ind.fsc_financial_services_analytics_quota_csv.htm&release=264.0.0&type=5)**  
    Here’s an example of the .CSV file you create to update the Analytics for Wealth Management quotas dataset.

#### See Also

- [Consumer Banking Starter Analytics Template](https://help.salesforce.com/s/articleView?id=analytics.bi_template_retail_banking.htm&type=5&language=en_US)