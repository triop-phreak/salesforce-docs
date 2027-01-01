---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 9553876c54cb47d96ca48dbb4d2b220356e42af27c8cbe3da637826774b04510
title: ConnectApi.AuthorizationReversalRequest
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_auth_reversal.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_auth_reversal.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d782a67e16d2488c3da4a0b7e004905971c5bc3e6dafd17eda6b03edc94d9f6
description: Authorization reversal input consumed by authorization reversal service.
---
# ConnectApi.AuthorizationReversalRequest

Authorization reversal input consumed by authorization reversal service.

Subclass of [ConnectApi.BaseRequest](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_gateway_callable_base.htm "Base parameters for making a request to the payment gateway.").

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| accountId | String | Account for the payment authorization reversal. Must match the payment authorization's account. |  | 51.0 |
| amount | Double | Amount of adjustment applied to the payment authorization. |  | 51.0 |
| comments | String | Users can add comments to provide additional details about a record. Maximum of 1,000 characters. |  | 51.0 |
| effectiveDate | Datetime | Date that the adjustment takes effect on the authorization. |  | 51.0 |