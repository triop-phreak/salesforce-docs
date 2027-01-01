---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: e965b8d80ed0d85a2262c14316fc7bc64345594b0f8c738ccadb07ee6b725d95
title: ConnectApi.TaxCustomerDetailsRequest
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_customer_details.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_customer_details.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3428a7c39d316d3900c6e3c72e9c34f25f742299e26d53b9a3946a78f748bf94
description: Customer details for the tax calculation.
---
# ConnectApi.TaxCustomerDetailsRequest

Customer details for the tax calculation.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| accountId | String | ID of the customer's account. | Optional | 55.0 |
| code | String | Customer code. | Optional | 55.0 |
| exemptionNo | String | Tax exemption number. | Optional | 55.0 |
| exemptionReason | String | Tax exemption reason. | Optional | 55.0 |