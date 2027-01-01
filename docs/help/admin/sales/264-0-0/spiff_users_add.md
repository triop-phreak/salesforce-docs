---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34fa92cc13f5b0575daf7df1ef293b63c924f2f4981cd5df90f6b2e15b697e65
title: Adding Users in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_users_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_users_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f8edf3308270105714ed54ca21b72e81ee320a8f61846d141c0f4e92cd68d4e
description: Add users in Salesforce Spiff by creating individual users manually, importing a spreadsheet with details for multiple user records, or syncing user records from an connected external system, such as Salesforce.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Adding Users in Salesforce Spiff

Add users in Salesforce Spiff by creating individual users manually, importing a spreadsheet with details for multiple user records, or syncing user records from an connected external system, such as Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_note.png)

Note Spiff labels manually added users as Manual Users, and these user records don’t sync automatically with third-party systems. Any related commission data for these users must be manually updated through the Data Import tool unless the same user IDs are used in both the synced system and the manually uploaded data.

After you add users, an admin invites users to Spiff, unless your company sets up single sign-on (SSO) access with an identity provider.

- **[Considerations for Adding Users in Salesforce Spiff from Multiple Sources](https://help.salesforce.com/s/articleView?id=sales.spiff_users_add_considerations.htm&release=264.0.0&type=5)**  
    Integrating users into Salesforce Spiff from multiple sources can lead to errors and system disruptions due to the creation of multiple user tables. Managing multiple user tables complicates user management, and plan assignments.
- **[Add a User Manually in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_user_add_manual.htm&release=264.0.0&type=5)**  
    Create an individual user in Salesforce Spiff manually.
- **[Import Users in Salesforce Spiff Manually](https://help.salesforce.com/s/articleView?id=sales.spiff_users_add_manual_import.htm&release=264.0.0&type=5)**  
    Admins can manually import users in Salesforce Spiff by downloading, modifying, and uploading a template .csv file. You can also add other admins.
- **[Invite Users to Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_users_invite.htm&release=264.0.0&type=5)**  
    If your organization isn’t using SSO, you can invite reps to see tier commissions in Salesforce Spiff.

#### See Also

- [Connectors for Salesforce and Third-Party Data in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_connector.htm&release=264.0.0&type=5 "Sync data from objects and fields in Salesforce or third-party providers for use Salesforce Spiff. Connector fields in Spiff represent the fields synced from the source data, versus calculated fields created in Designer.")
- [Set Up Single Sign-On for Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_sso.htm&release=264.0.0&type=5 "Support a more efficient experience for users who log in to Salesforce Spiff by setting up SAML single sign-on (SSO) with an identity provider, including Google, Okta, and Microsoft Azure Active Directory. Configure settings in your identity provider and in Spiff.")