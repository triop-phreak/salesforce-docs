---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9031298305031519bd4aea0ce87d1c3b28d551d9887ab07fb0023053c5e48bc6
title: Billing Management Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_billing_management_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_billing_management_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e01c595578b1c513d7739acf2de75cd8ea0c1c5ed511485eded608c74fd4ce9
description: Vlocity does not include a billing engine, but Vlocity can access, report, and analyze billing data. Prebuilt processes and the Vlocity data model interact with billing data. The Vlocity Billing Management module, not an engine, aggregates billing data across multiple billers. Billing Management aggregates billing data on a schedule.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Billing Management Overview

Vlocity does not include a billing engine, but Vlocity can access, report, and analyze billing data. Prebuilt processes and the Vlocity data model interact with billing data. The Vlocity Billing Management module, not an engine, aggregates billing data across multiple billers. Billing Management aggregates billing data on a schedule.

For example, you can call the information up when a call comes in or schedule a monthly data load. Reporting can store bill, bill line items, and Omnistudio Data Mapper data.

Communications-specific objects and the data model extend the Salesforce Case object to support billing disputes. Billing Management includes billing reports and dashboards, billing and usage interfaces, and data maintenance service.

You can manage billing directly from a Billing Aggregator, Billing, Business, or Consumer Account record. Statements, statement line items, and account balances are imported from your company's billing system. View comprehensive billing and usage reports. Add payment methods and create payment adjustments directly from the account record to be exported to the billing system for processing.

Neither Salesforce nor Vlocity are billing systems, but Billing Management retrieves specific information from other systems. This enables the customer service representative to handle billing questions. Representatives can make payments and adjustments. System administrators can define payment and adjustment methods and options.

## Billing Profile

The Billing Profile section includes all billing information for a customer, including payment methods, billing methods, and autopay options.

![The Billing Profile section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/billingprofile.png)

## Billing Information

The Billing and Usage Information Visualforce page displays a variety of billing and usage reports, depending on the account type. In the example below, the image shows a graph of an account's billing by month, a pie chart of billing by type, and a graph of usage by type.

![Figure is described in the preceding text.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/billinginformation.png)

## Statements

The Statements related list displays recent statements, imported from your company's billing system.

![The Statements related list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/staements01.png)

Click a statement to open the Statement record.

Each statement has statement line items, which display details for a product or service.

![The Statement Line Item Detail section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/staements02.png)

Any billing or service disputes related to the line item appear on the Statement Line Item record.

![The Statement Line Items related list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/staements03.png)

## Account Balances

The Account Balances related list displays a running balance for the account imported from your company's billing system.

![The Account Balances related list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/accountbalances.png)

## Payments and Adjustments

The Payments & Adjustments related list displays recent payments and customer service or other system adjustments. You can enter a new payment method or adjustment. The payment or adjustment is sent to your company's billing system for processing.

![The Payments & Adjustments related list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/paymentsandadjustments.png)

## Payment Methods

The Payment Methods related list displays all payment methods on file. You can also add new payment methods or remove payment methods that are no longer in use. You can add a new credit card, bank account, or other payment method to the account record.

![The Payment Methods related list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/paymentmethods.png)