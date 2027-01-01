---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 506ad50cfa8c65e16f4b94eeabebe64e4052d5589889ad520d18dead736f7080
title: Understand Your Pricing Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_pricing_operations_console_sections.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_operations_console_sections.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dcd9c43aec17c7c6da870c045bce91f13ce70ccf43768ab57f7e9c8bf0ad23a8
description: The Revenue Cloud Operations Console has four sections that show you how your pricing data is used.
products:
  - Revenue Cloud
release: "264"
---
# Understand Your Pricing Data

The Revenue Cloud Operations Console has four sections that show you how your pricing data is used.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition_rca_only"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

## Console Sections

 
| SECTION | DESCRIPTION |
| --- | --- |
| Price Waterfall Storage | Shows the amount of data consumed by the Price Waterfall. |
| Decision Tables | Shows the number of decision tables that Salesforce Pricing uses to run the pricing processes. |
| API Calls | Shows the number of API calls you’ve used out of your allotted limit. |
| Pricing API Executions | Shows the list of logs that are generated after a pricing API is run. |

## Pricing API Execution Log Details

When a pricing API is run, a log is generated with the following details:

 
| log detail | DESCRIPTION |
| --- | --- |
| Execution ID | The ID generated every time a pricing API runs. |
| Created Date | The date the API execution log was created. |
| Status | The status of the API response, whether it succeeded or failed. |
| API Endpoint | The unique API endpoint that is called during the execution. |
| Reference Key | The reference ID that a consuming functional area must pass in the API to search for specific logs in the Revenue Cloud Operations Console. |
| Created By ID | The user who executed the API. |