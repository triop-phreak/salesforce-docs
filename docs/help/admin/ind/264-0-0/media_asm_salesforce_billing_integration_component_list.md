---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5d577114320b96f4c5e4de703e894e6dc3896646d45f9a4a8ab17f250d88843
title: Salesforce Billing Integration Component List
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_salesforce_billing_integration_component_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_salesforce_billing_integration_component_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f861c8f3d11d2550d047af5cdd0f46a65ee49724682d773dee9c90387dce7389
description: Advertising Sales Management integrates with Salesforce Billing, to enable you to easily generate and send invoices to your customers. Here is a list of core components used in the Advertising Sales Management and Salesforce Billing integration.
products:
  - Media
release: "264"
---
# Salesforce Billing Integration Component List

Advertising Sales Management integrates with Salesforce Billing, to enable you to easily generate and send invoices to your customers. Here is a list of core components used in the Advertising Sales Management and Salesforce Billing integration.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

For the Winter '23 components list, download the [Salesforce Industries Billing Components Winter '23 YAML file](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/3m000000xMjL/vXISLzu7SXCmJ4lH6Ovl9ULGTd0jyLVMTMOeCAZ.cIA).

## Interfaces

Following is a list of Interfaces used in the Advertising Sales Management and Salesforce Billing integration.

- MyInvoicesInterface. This Interface provides flexibility in getting all invoice record details and displaying them in the SelfCare portal.
- BillingProfileInterface. This Interface provides flexibility in setting profiles. This interface is called during onboarding.
- ProcessBillingInterface. This Interface provides flexibility in updating all billing fields. This interface is called after an Order is generated.

## Apex Classes

Following is a list of Apex Classes used in the Advertising Sales Management and Salesforce Billing integration.

- MediasfBillingHandler. This Apex class calls the appropriate Interfaces and passes the data.
- SFMediaProcessBilling. This Apex class processes Salesforce Billing records and updates the Salesforce Billing fields, including Billable Unit Price, Unit Price, Start Date, and End Date.
- SFBillingProfileImplementation. This Apex class updates the Account.Bill\_To\_Contact field in the Account, which is used in email distribution.
- SFBillingMyInvoicesImplementation. This Apex class queries all invoices related to an account, and displays them in the UI.

## FlexCards

Following is a list of FlexCards used in the Advertising Sales Management and Salesforce Billing integration.

- sfiBillingMyInvoices. This FlexCard displays invoice data fetched from MyInvoicesInterface.

## Lightning Web Components

Following is a list of Lightning Web Components (LWCs) used in the Advertising Sales Management and Salesforce Billing integration.

- SfiBillingMyInvoiceHandler. This LWC is a handler which allows users to download invoices if there is no generated PDF. This LWC works with the sfiBillingMyInvoices FlexCard.

## Omnistudio Data Mappers

Following is a list of Data Mappers used in the Advertising Sales Management and Salesforce Billing integration.

- sfiAdsExtractPaymentTerms. This Data Mapper extracts the payment terms from the account, and is later set in the Order.
- sfiAdsUpdateInvoiceBatchInOrder. This Data Mapper updates the invoice batch in the Order. By default, Orders created on even dates are designated Batch 1, while orders created on odd dates are designated Batch 2.

## Integration Procedures

Following is a list of Integration Procedures used in the Advertising Sales Management and Salesforce Billing integration.

- sfiAds\_BillingProfileSetUp. This Integration Procedure calls the SFBillingProfileImplementation Apex class.
- sfiAds\_getAllInvoices. This Integration Procedure calls the SFBillingMyInvoicesImplementation Apex class. The sfiAds\_getAllInvoices Integration Procedure is used by the sfBillingMyInvoices FlexCard to fetch invoices data.
- sfiAds\_processBilling. This Integration Procedure is called after an Order is created. The sfiAds\_processBilling Integration Procedure calls the SFMediaProcessBilling Apex class after checked whether billing has been enabled.

## Fields

Following is a list of account-level fields used in the Advertising Sales Management and Salesforce Billing integration.

- Account\_Balance\_\_c
- PaymentTerm\_\_c
- Total\_Credit\_Balance\_\_c
- Total\_Debit\_Balance\_\_c
- Total\_Invoice\_Balance\_\_c

## Layouts

Following is a list of Layouts used in the Advertising Sales Management and Salesforce Billing integration.

- Vlocity Media AdSales Billing Layout