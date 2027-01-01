---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 02ef6f86af2672192ffb0e8ec2dcc36f4bfead6211e8675759a5afdab715521e
title: ConnectApi.TaxAddressesRequest
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_addresses.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_addresses.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: a677effa0800a970512bc642956010f0b14bd815248cca192af42a0c19ba0083
description: Addresses, including the Bill To address, Ship From address, Ship to address, and Sold To address.
---
# ConnectApi.TaxAddressesRequest

Addresses, including the Bill To address, Ship From address, Ship to address, and Sold To address.

| Name | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| billTo | [ConnectApi.​TaxAddress​Request](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_tax_address.htm "Address input representation for tax calculation.") | Bill To address. | Optional | 55.0 |
| shipFrom | [ConnectApi.​TaxAddress​Request](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_tax_address.htm "Address input representation for tax calculation.") | Ship From address. | Optional | 55.0 |
| shipTo | [ConnectApi.​TaxAddress​Request](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_tax_address.htm "Address input representation for tax calculation.") | Ship To address. | Optional | 55.0 |
| soldTo | [ConnectApi.​TaxAddress​Request](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_tax_address.htm "Address input representation for tax calculation.") | Sold To address. | Optional | 55.0 |