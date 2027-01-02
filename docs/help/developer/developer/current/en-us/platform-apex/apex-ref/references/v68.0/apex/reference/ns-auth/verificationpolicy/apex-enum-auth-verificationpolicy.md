---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9532b8c93ce9245ad0ab720be400267b76bedc5da4fc0a0acaf71d70cef17a7f
title: VerificationPolicy Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-auth/verificationpolicy/apex-enum-auth-verificationpolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-auth-verificationpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 859bb40c8e364886e6281de383d94da1defa65fdb0cfefeae44d5ccd4b16e6e8
products:
  - Salesforce Platform
---

# VerificationPolicy Enum

The `Auth.VerificationPolicy` enum contains an identity verification policy value used by the `SessionManagement.generateVerificationUrl` method.

## Usage

The enum value is an argument in the [`SessionManagement.generateVerificationUrl`](https://developer.salesforce.com/docs/platform/apex-ref/references/sessionmanagement/apex-class-auth-sessionmanagement.md#generateverificationurlpolicy-description-destinationurl) method. The value indicates the session security policy required to initiate identity verification for the user’s session.

## Enum Values

The `Auth.VerificationPolicy` enum has this value.

|Value|Description|
|-----|-----------|
|`HIGH_ASSURANCE`|The security level for the user’s current session must be High Assurance.|

