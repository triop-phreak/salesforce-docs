---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2c14cc20c230e4ab2bcd3497ae2f84a15dd9452a6c029af500c667a06b7fe3c
title: ConfigurationExecutionEnum Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/apex-reference/ns-revsalestrxn/configurationexecutionenum/apex-enum-revsalestrxn-configurationexecutionenum.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-enum-revsalestrxn-configurationexecutionenum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 63cb770e06b36b3e544fa62ebc7bd6edad14316774cd5a57ba1a14e2bd8c5806
products:
  - Revenue Cloud
---

# ConfigurationExecutionEnum Enum

Specifies the configuration method for the place sales transaction request.

## Usage

Use these enum values for the `configurationExecutionEnum` property in the [PlaceSalesTransactionExecutor](https://developer.salesforce.com/docs/revenue/revenue-management/placesalestransactionexecutor/apex-class-revsalestrxn-placesalestransactionexecutor.md) class.

## Enum Values

The `RevSalesTrxn.ConfigurationExecutionEnum` enum has these values.

|Value|Description|
|-----|-----------|
|`Force`|Specifies to enforce the predefined configuration process during the sales transaction process.|
|`Skip`|Specifies to skip the configuration process during the quote creation process. The default value is `Skip`.|
|`System`|Specifies the system to determine whether the configuration process is required.|

Example `Force`:



Example `Skip`:



Example `System`:



