---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: f0223fbe0bc752a59b22191bbd420e3c16cef8cbb3dda18fe5689f88a3501f34
title: ConnectApi.ReferencedRefundRequest
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_referenced_refund.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_referenced_refund.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0661215e3455c8c592ae30343814db728346079157e194478a3b06d820c6e7be
description: Referenced refund input.
---
# ConnectApi.ReferencedRefundRequest

Referenced refund input.

Subclass of [ConnectApi.RefundRequest](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_refund.htm "Refund input.").

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| accountId | String | ID of the account linked to the referenced refund request. | Optional | 50.0 |
| amount | Double | Amount refunded. | Required | 50.0 |
| clientContext | String | Context for payment APIs. Used for a payment caller to re-establish context. | Optional | 50.0 |
| comments | String | Optional comments for the refund. | Optional | 50.0 |
| effectiveDate | Datetime | Date when the refund becomes effective. | Optional | 50.0 |
| paymentGroup | [ConnectApi.​PaymentGroupRequest](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_payment_group.htm "Payment group input consumed by a payment group service.") | Payment group details associated with the refund request. | Optional | 50.0 |