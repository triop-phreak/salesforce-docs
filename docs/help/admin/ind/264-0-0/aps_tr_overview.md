---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1858a1fdbc97b3abbe513a85a278e0602931618660d2c32d7cdc1a51132b3f2
title: Tax and Revenue Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_tr_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_tr_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6084dafff5e635081b7bf861f45c71271e1b2aaeee9003f32ef37b243778707e
description: Give taxpayers secure self-service access to a complete, unified view of their own tax data and AI-powered answers in a conversational chat window.
products:
  - Public Sector
release: "264"
---
# Tax and Revenue Management

Give taxpayers secure self-service access to a complete, unified view of their own tax data and AI-powered answers in a conversational chat window.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note Tax and Revenue Management for Public Sector is an add-on to Public Sector Solutions. Your org also requires Data 360, Agentforce, and Experience Cloud. Contact your Salesforce account executive for license details.

Tax and Revenue Management for Public Sector Solutions brings together three components that work as a system to modernize taxpayer services.

Taxpayer 360 Data Model

A set of Data 360 data model objects (DMOs) that represent every object in the tax lifecycle, including tax types, accounts, filings, payments, assessments, and supporting documents. Ingest tax data from your systems into these DMOs to build a unified, query-ready taxpayer profile. For more developer reference and setup, see [Tax and Revenue Data Model Reference](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/aps_data_model_tax_rev.htm) in the Public Sector Solutions Data Model Gallery and [Tax and Revenue Management](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/aps_tr_data_model_reference.htm) in the Public Sector Developer Guide.

Self-Service Taxpayer Portal

An Experience Cloud site built on the Public Sector Tax and Revenue Portal template. Registered taxpayers log in and review their own filing history, account balances, payments, refund status, and an AI-generated summary of their tax profile. The portal queries Data 360 and enforces row-level identity isolation so each taxpayer sees only their own records.

Tax Advocate Agent

An AI-powered conversational agent embedded in the taxpayer portal. The agent answers questions about tax policies and procedures, and taxpayer-specific questions like, “Where is my refund?” and “Do I have outstanding liabilities?” by using a configurable knowledge base and account-specific information from Data 360. See [Tax Advocate Agent](https://help.salesforce.com/s/articleView?id=ind.aps_tr_tax_advocate_agent.htm&release=264.0.0&type=5 "Use the Tax Advocate agent to answer taxpayer questions about filings, filing assessments, refunds, payments, and tax policy in a chat window on your taxpayer portal.").

## Who Uses Agentforce Tax and Revenue

Tax Administrator

Sets up and configures the feature, manages licenses and permissions, and maintains the taxpayer portal and Agentforce agent. See [Set Up Tax and Revenue](https://help.salesforce.com/s/articleView?id=ind.aps_tr_set_up_tax_and_revenue.htm&release=264.0.0&type=5 "Turn on the Tax and Revenue org preference, use the default data space or create one for tax data. Then select that data space in Tax and Revenue Settings. Enable person accounts and set up security for taxpayer identification.").

Taxpayer

An authenticated community user who logs in to the taxpayer portal to view their own tax records and interact with the Agentforce agent. The Tax Portal supports users who have the Customer Community Plus and Customer Community Plus Login user licenses.

- **[Assign Tax and Revenue Permissions to Internal Users](https://help.salesforce.com/s/articleView?id=ind.aps_tr_assign_permissions.htm&release=264.0.0&type=5)**  
    Confirm that internal admins have Customize Application, and assign Data Cloud Architect to users who configure Data 360.
- **[Set Up Tax and Revenue](https://help.salesforce.com/s/articleView?id=ind.aps_tr_set_up_tax_and_revenue.htm&release=264.0.0&type=5)**  
    Turn on the Tax and Revenue org preference, use the default data space or create one for tax data. Then select that data space in Tax and Revenue Settings. Enable person accounts and set up security for taxpayer identification.
- **[Configure Taxpayer Portal Access to Tax Data](https://help.salesforce.com/s/articleView?id=ind.aps_tr_configure_portal_data_access.htm&release=264.0.0&type=5)**  
    Tag the Tax and Revenue data model objects for portal visibility. Then create a data governance policy so that authenticated taxpayers can read their own data in the portal.
- **[Create the Taxpayer Portal Site](https://help.salesforce.com/s/articleView?id=ind.aps_tr_configure_taxpayer_portal.htm&release=264.0.0&type=5)**  
    Create an Experience Cloud site by using the Public Sector Tax and Revenue Portal template.
- **[Register Taxpayer Portal Users](https://help.salesforce.com/s/articleView?id=ind.aps_tr_register_portal_users.htm&release=264.0.0&type=5)**  
    Onboard taxpayers with a bulk upload or a registration page, and store each taxpayer's identification number and identification type on an Identity Document record.
- **[Assign Permissions to Taxpayer Portal Users](https://help.salesforce.com/s/articleView?id=ind.aps_tr_assign_portal_permissions.htm&release=264.0.0&type=5)**  
    Assign the permission set license and permission sets that taxpayer community users need to access the taxpayer portal.
- **[Customize the Taxpayer Portal](https://help.salesforce.com/s/articleView?id=ind.aps_tr_customize_taxpayer_portal.htm&release=264.0.0&type=5)**  
    Use Experience Builder to customize your taxpayer portal site. Change tab labels, reorder and rename fields and columns, update branding, set the currency format, customize error and empty states, and customize the AI Summary prompt.
- **[Taxpayer Portal Data Providers and Expressions](https://help.salesforce.com/s/articleView?id=ind.aps_tr_portal_data_providers.htm&release=264.0.0&type=5)**  
    Reference for the TaxpayerProfile and TaxpayerActivity data providers and related platform expressions. Data providers and expressions supply the live taxpayer data to Tax Center components in the Taxpayer portal.
- **[Tax Advocate Agent](https://help.salesforce.com/s/articleView?id=ind.aps_tr_tax_advocate_agent.htm&release=264.0.0&type=5)**  
    Use the Tax Advocate agent to answer taxpayer questions about filings, filing assessments, refunds, payments, and tax policy in a chat window on your taxpayer portal.