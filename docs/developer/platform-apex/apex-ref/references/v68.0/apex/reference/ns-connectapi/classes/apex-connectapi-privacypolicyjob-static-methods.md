---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: afc130208100138df5251403959a2b442b6eec5accc1e2561233b11640fa29a0
title: PrivacyPolicyJob Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-privacypolicyjob-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-privacypolicyjob-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 913b2d257ae5795dd8f64073c76eb42143b3907b35f70031549b16f65e98ca79
products:
  - Salesforce Platform
---

# PrivacyPolicyJob Class

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## PrivacyPolicyJob Methods

These methods are for `PrivacyPolicyJob`. All methods are static.

- **[submitRtbfRunRequest(rtbfRunRequestInputRepresentation)](#submitrtbfrunrequestrtbfrunrequestinputrepresentation)**


    Schedule a Right to Be Forgotten request to run next.

### `submitRtbfRunRequest(rtbfRunRequestInputRepresentation)`

Schedule a Right to Be Forgotten request to run next.

#### API Version

67.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RtbfRunRequestResult submitRtbfRunRequest(ConnectApi.RtbfRunRequestInput rtbfRunRequestInputRepresentation)`


#### Parameters

- _rtbfRunRequestInputRepresentation_

  - : Type: [`ConnectApi.RtbfRunRequestInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-rtbf-run-request.md)

    A ConnectApi.RtbfRunRequestInput class containing the ID of the Right to Be Forgotten request to execute.

#### Return Value

Type: [`ConnectApi.RtbfRunRequestResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-rtbf-run-request-output.md)

#### Usage

Your org must have the Privacy Center license. Only users with the Manage Privacy Center Policies permission can run a Right to Be Forgotten request.

#### Example

```apex
ConnectApi.RtbfRunRequestInput input = new ConnectApi.RtbfRunRequestInput();
input.rtbfRequestId = '<PrivacyRTBFRequest Id>';

ConnectApi.RtbfRunRequestResult result = ConnectApi.PrivacyPolicyJob.submitRtbfRunRequest(input);
```
