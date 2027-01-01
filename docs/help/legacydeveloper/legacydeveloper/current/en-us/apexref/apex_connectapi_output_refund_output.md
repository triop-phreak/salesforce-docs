---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 094bc1a5495dacfb0ceee2abf76e88ff8a0a828a8bb34653d7f7edd4f7423125
title: ConnectApi.RefundResponse
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_refund_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_refund_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: be8280077f56820f60178c271adeb281e4afa53d969e411b4bdfd0bb12ab511c
description: Refund output.
---
# ConnectApi.RefundResponse

Refund output.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| accountId | String | ID of the account related to the refund record. | 50.0 |
| amount | Double | Total amount of the refund transaction performed in the payment request. | 50.0 |
| currencyIsoCode | String | Three-letter ISO 4217 currency code associated with the payment group record. | 50.0 |
| effectiveDate | Datetime | Date that the refund becomes effective. | 50.0 |
| id | String | ID of the refund record. | 50.0 |
| refundNumber | String | Number of the refund record that was created as a result of the request processing. | 50.0 |
| requestDate | Datetime | Date when the refund occurred. | 50.0 |
| status | String | Indicates the results of processing the refund transaction in the gateway. Can be DRAFT, PROCESSED or CANCELLED. | 50.0 |