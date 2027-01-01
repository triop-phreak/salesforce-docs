---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: ea6520e256acd11a1f6d9d63f6fc2bc30459a210d8003c12aa77c454518d054b
title: ConnectApi.TaxAddressesResponse
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_addresses_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_addresses_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23f065957c233871ab8c944f4047d725ca1cdd8dd4cffd9431a32f09e691ebac
description: The Ship From, Ship To, and Sold To addresses used during tax calculation.
---
# ConnectApi.TaxAddressesResponse

The Ship From, Ship To, and Sold To addresses used during tax calculation.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| shipFrom | [ConnectApi.​TaxAddress​Response](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_address_output.htm "Location code of an address.") | The Ship From address used in tax calculation. | 55.0 |
| shipTo | [ConnectApi.​TaxAddress​Response](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_address_output.htm "Location code of an address.") | The Ship To address used in tax calculation. | 55.0 |
| soldTo | [ConnectApi.​TaxAddress​Response](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_address_output.htm "Location code of an address.") | The Sold To address used in tax calculation. | 55.0 |