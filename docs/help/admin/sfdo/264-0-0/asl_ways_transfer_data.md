---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a1ed57066064cbe3484cf54484f8c074303e79bb7a8021aba20a3af0f805e91
title: Ways to Transfer Your Accounting Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/asl_ways_transfer_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.asl_ways_transfer_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2654c649fc440d0b9fca9dc5c612e3be2f7be6dd8acfb1426aa38268e5c82602
description: Accounting Subledger creates accounting data that you can transfer to your accounting software with minimal effort via reports or integration.
products:
  - Education
  - Cross Cloud
release: "264"
---
# Ways to Transfer Your Accounting Data

Accounting Subledger creates accounting data that you can transfer to your accounting software with minimal effort via reports or integration.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="REQUIRED EDITIONS"><caption>REQUIRED EDITIONS</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Accounting Subledger</td></tr></tbody></table>

- **[Export via Reports](https://help.salesforce.com/s/articleView?id=sfdo.asl_ways_transfer_data.htm&release=264.0.0&type=5)**  
    Export accounting data into a CSV file, edit that file as needed, and then import it into the destination system. We recommend this method when you want to review accounting data before import.
- **[Integration](https://help.salesforce.com/s/articleView?id=sfdo.asl_ways_transfer_data.htm&release=264.0.0&type=5)**  
    There are multiple ways to import Accounting Subledger's data automatically into your accounting system.
- **[Considerations for Reports and Integration](https://help.salesforce.com/s/articleView?id=sfdo.asl_ways_transfer_data.htm&release=264.0.0&type=5)**  
    In Accounting Subledger, you can create custom objects and fields to generate transaction journal records. Make sure that you add your new custom fields to your integration or export reports.

## Export via Reports

Export accounting data into a CSV file, edit that file as needed, and then import it into the destination system. We recommend this method when you want to review accounting data before import.

To have the latest accounting data, you can start the Accounting Subledger job manually to generate transaction journal records.

Refer to your accounting software's documentation for information on required data and formatting.

## Integration

There are multiple ways to import Accounting Subledger's data automatically into your accounting system.

- Develop a custom integration solution to send or retrieve accounting data on a defined cadence, typically using Apex on the Salesforce side. Some accounting software allows for code execution on the same server.
- Use a middleware solution (such as Mulesoft) that moves data between systems automatically.
- Some accounting systems are built directly on the Salesforce platform. Additional development can be required to ensure data compatibility.

You can automate as much or as little of the process as you like. If you're not sure where to begin, contact Salesforce Customer Support for recommendations on partners experienced in automation, specifically with Accounting Subledger. Keep in mind these considerations when setting up an integration.

- Custom solutions offer greater control over the integration, but require someone to write and maintain them over time. Don't think of a developed solution as a one-and-done solution.
- Middleware is often simple to set up and maintain, but comes with additional cost. And not all middleware solutions are alike; some solutions are more complicated and require advanced expertise.

## Considerations for Reports and Integration

In Accounting Subledger, you can create custom objects and fields to generate transaction journal records. Make sure that you add your new custom fields to your integration or export reports.

If you enable multiple currencies, you can add currency-related fields to your integration or export reports. Keep in mind these behaviors.

- Salesforce adds a Currency field to every object with a field of the currency data type. This field contains the currency code of the record's primary currency, such as USD, MXN, or GBP.
- Every field of the currency data type has a counterpart with (converted) appended to the field label. For example, Accounting Subledger has a Debit Amount field, and enabling multiple currencies creates a Debit Amount (converted) field.

To display the conversion rate on a record, create a custom field on the Transaction Journal object with these values:

- Name: Exchange Rate
- Type: Formula (Number)
- Formula: CURRENCYRATE(TEXT(CurrencyIsoCode))

See [Manage Multiple Currencies](https://help.salesforce.com/articleview?id=admin_currency.htm&type=5).