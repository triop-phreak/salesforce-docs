---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3037953544a954ad2be08a4b95c8658def622b6f517478dc8efa36659cb0849f
title: PrivacyPolicyService Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-privacypolicyservice-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-privacypolicyservice-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 096c3031e31f8c9d78169b4c5b69f74edbfa1c025875c928bfb5b9ebf120a6f0
products:
  - Salesforce Platform
---

# PrivacyPolicyService Class

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## PrivacyPolicyService Methods

These methods are for `PrivacyPolicyService`. All methods are static.

- **[submitPolicyRunRequest(policyId)](#submitpolicyrunrequestpolicyid)**


    Run a data management policy now.

### `submitPolicyRunRequest(policyId)`

Run a data management policy now.

#### API Version

67.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.PrivacyPolicyRunRequest submitPolicyRunRequest(String policyId)`


#### Parameters

- _policyId_

  - : Type: String

    ID of the data management policy to run.

#### Return Value

Type: [`ConnectApi.PrivacyPolicyRunRequest`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-privacy-policy-run-request-output.md)

#### Usage

Your org must have the Privacy Center license. Only users with the Manage Privacy Center Policies permission can run a data management policy.

#### Example

```apex
String policyId = '8soXXXXXXXXXXXXXXX'; // data management policy ID
ConnectApi.PrivacyPolicyRunRequest result = ConnectApi.PrivacyPolicyService.submitPolicyRunRequest(policyId);

System.debug('success=' + result.success);
System.debug('jobId=' + result.jobId);
System.debug('errorMessage=' + result.errorMessage);
```
