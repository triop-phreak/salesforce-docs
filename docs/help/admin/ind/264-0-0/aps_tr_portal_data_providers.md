---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca2745a83aba1a73c872833cca1eef6c20f72df34349c89593ebdf40c6136773
title: Taxpayer Portal Data Providers and Expressions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_tr_portal_data_providers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_tr_portal_data_providers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71b45e2c4723481e26cd36a77052d331c9e5da9b89cac290a40f427e3b05cbdc
description: Reference for the TaxpayerProfile and TaxpayerActivity data providers and related platform expressions. Data providers and expressions supply the live taxpayer data to Tax Center components in the Taxpayer portal.
products:
  - Public Sector
release: "264"
---
# Taxpayer Portal Data Providers and Expressions

Reference for the TaxpayerProfile and TaxpayerActivity data providers and related platform expressions. Data providers and expressions supply the live taxpayer data to Tax Center components in the Taxpayer portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## About Tax Center Data Providers

The Tax Center page uses two data providers that supply live taxpayer data to portal components. Bind component properties to these expressions in Experience Builder. To learn more about how to customize Tax Center tabs, fields, branding, and error and empty states, see [Customize the Taxpayer Portal](https://help.salesforce.com/s/articleView?id=ind.aps_tr_customize_taxpayer_portal.htm&release=264.0.0&type=5 "Use Experience Builder to customize your taxpayer portal site. Change tab labels, reorder and rename fields and columns, update branding, set the currency format, customize error and empty states, and customize the AI Summary prompt."). To learn more about general platform data expressions, see [Use Expressions to Add Dynamic Data to LWR Sites.](https://developer.salesforce.com/docs/atlas.en-us.exp_cloud_lwr.meta/exp_cloud_lwr/advanced_expressions.htm)

## TaxpayerProfile Expressions

TaxpayerProfile is a page-level data provider. It fetches the taxpayer's profile when the page loads by using the logged-in user's Contact ID.

| Expression | Type | Description |
| --- | --- | --- |
| `{!TaxpayerProfile.ClientState}` | Object | Provider lifecycle state. |
| `{!TaxpayerProfile.ClientState.isLoading}` | Boolean | True while fetching. |
| `{!TaxpayerProfile.ClientState.hasErrors}` | Boolean | True on API error. |
| `{!TaxpayerProfile.ClientState.isEmpty}` | Boolean | True when the taxpayer isn't linked to a tax account. |
| `{!TaxpayerProfile.TaxAccount.availableTaxYears}` | Array | List of tax years available for this taxpayer. |
| `{!TaxpayerProfile.LatestTaxYear}` | Integer | Most recent tax year. Auto-seeds the Activity provider. |

## TaxpayerActivity Expressions

TaxpayerActivity is a component-level data provider scoped to the Tax Center Container. It fetches tax data for the selected year and refetches automatically when the taxpayer changes the year in the Filing Period selector.

| Expression | Type | Description |
| --- | --- | --- |
| `{!TaxpayerActivity.ClientState}` | Object | Provider lifecycle state. |
| `{!TaxpayerActivity.ClientState.isLoading}` | Boolean | True while fetching. |
| `{!TaxpayerActivity.ClientState.hasErrors}` | Boolean | True on API error. |
| `{!TaxpayerActivity.ClientState.isEmpty}` | Boolean | True when the year has no records. |
| `{!TaxpayerActivity.Filings}` | Array | All tax filings for the selected year. |
| `{!TaxpayerActivity.Documents}` | Array | Income documents such as W-2 and 1099. |
| `{!TaxpayerActivity.Payments}` | Array | Tax payments and deposits. |
| `{!TaxpayerActivity.Refunds}` | Array | Refund records. |
| `{!TaxpayerActivity.Assessments}` | Array | Tax assessments linked to filings. |
| `{!TaxpayerActivity.TaxYear}` | Integer | Currently selected tax year. |
| `{!TaxpayerActivity.Currency}` | String | Currency code, such as USD. |
| `{!TaxpayerActivity}` | Object | Full activity object. Pass to panels and AI Summary. |