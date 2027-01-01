---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63f2530c34a144d25212906e45116f8b37f0462eede170d3660c389d06058293
title: Custom Settings in Financial Services Cloud (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_custom_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_custom_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a6f9a6ab69f178a1b7a2dc63b48ce928ade86219f69b0ffe035b4a38b904bfe
description: Custom settings enable you to alter the behavior of your Financial Services Cloud installation.
products:
  - Financial Services
release: "264"
---
# Custom Settings in Financial Services Cloud (Managed Package)

Custom settings enable you to alter the behavior of your Financial Services Cloud installation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Hierarchical settings can be applied to the org, objects, and users with settings applying to the entities lower down the hierarchy. For example, assessing applied to org automatically applies to objects and users.

Financial Services Cloud Custom Settings    
| Settings group | Setting | Effect | Hierarchical |
| --- | --- | --- | --- |
| B2C Lead Company Name Config | Override Company Name | Indicates whether the company name is replaced with a lead name when saving a lead with a record type of B2C. See [Configure Company Name Override for Leads](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_config_lead_company_name.htm&type=5&language=en_US) | Yes |
| Individual Excluded Fields | Excluded Fields | List of fields that are not returned for an Individual. | No |
| Industries Application Config | Account Name format | Indicates whether account name is displayed as \[last name\] \[first name\] or \[first name\] \[last name\]. See [Reorder an Individual’s First and Last Names](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_admin_guide.meta/financial_services_cloud_admin_guide/fsc_admin_reorder_first_last_names.htm). | Yes |
| Industries Application Config | Application Name | For internal use only. | Yes |
| Industries Application Config | Create Inverse | Indicates whether reciprocal AAR record is created. | Yes |
| Industries Application Config | Default Individual Type | Indicates the default record type for individuals. Defaults to **Individual**. | Yes |
| Industries Application Config | Dependent Packages | Comma-separated list of dependent packages whose fields will be auto resolved. For example, by including FSC in this list, when Amount\_\_c is entered in query builder its namespace is automatically added so the query builder uses <namespace>\_\_Amount\_\_c. | Yes |
| Industries Application Config | Individual Account Creation from Contact | Indicates whether the account part of the Individual is created when creating a contact | Yes |
| Industries Application Config | Lead Conversion Batch Size | Defines the batch size for processing lead conversions when converting multiple Individual leads. | Yes |
| Industries Application Config | Multiple Relationship Groups | Enables a contact to be a member or related member of multiple relationship groups. See [Enable Multiple Relationship Groups](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_multi_groups.htm&type=5&language=en_US) | Yes |
| Industries Application Config | Page Layout Api Version | Specifies the REST API version used when retrieving page layout information. | Yes |
| Industries Application Config | Restrict ACR Record Visibility | Indicates whether only users with at least read access to the account and contact records in an account-contact relationship record can see the record in relationship components. | Yes |
| Industries Application Config | Show Detailed Error Messages | Indicates whether a detailed error message is shown when someone performs an action without having permission. See [Show Detailed Error Messages](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_show_detailed_errors.htm&type=5&language=en_US) | Yes |
| Industries Application Config | Sync Individual System Fields | Indicates whether Account and Contact system fields are kept in sync when an insert is performed on either entity. | Yes |
| Manage Client Interaction Dates | Enable | Updates and shows Next and Last Interaction dates for an account. Enables task and event triggers that keep interaction dates in sync. | No |
| Record Rollup Configuration | \- | Configure record rollups for objects in Financial Services Cloud. |   |
| Use Person Account | Enable | Indicates whether the org uses the person account model for individuals. Personal care model is turned on by default. See [Enable Person Accounts in Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_person_acct.htm&release=264.0.0&type=5 "Complete these steps to enable and configure person accounts for your org."). | No |
| Wealth Application Config | Enable Business Referrals Made | Indicates whether the Business Referrals made list and referrals made summary components are enabled. | Yes |
| Wealth Application Config | Enable Group Record Rollups | Indicates whether rolling of household\_\_c field to records is performed. See [Temporarily Disable Rollups to Accelerate Data Loads](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_show_disable_rollups.htm&type=5&language=en_US) | Yes |
| Wealth Application Config | Enable Referrer Score | Indicates whether referrer score calculations are performed. See [Enable the Referrer Score](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_config_referrals_enable_scoring.htm&type=5&language=en_US) | Yes |
| Wealth Application Config | Enable Rollup Summary | Indicates whether rollup summary calculations are performed. See [Temporarily Disable Rollups to Accelerate Data Loads](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_show_disable_rollups.htm&type=5&language=en_US) | Yes |
| Wealth Application Config | Group Record Rollup Timestamp | For internal use only. | Yes |
| Wealth Application Config | Interaction Update Frequency | Specifies the frequency (in minutes) with which the Last Interaction and Next Interaction dates are updated. | Yes |
| Wealth Application Config | Rejected Referral Status | Indicates whether the Lead Status is used to identify rejected referrals. | Yes |
| Wealth Application Config | Rollup Summary Timestamp | For internal use only. | Yes |