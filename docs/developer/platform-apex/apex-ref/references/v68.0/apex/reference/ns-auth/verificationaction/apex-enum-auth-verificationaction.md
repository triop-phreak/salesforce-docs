---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce59ee69269ca8ea71f5fe215d0c24149634bf9e3f335e6c459e1f6055ceaa40
title: VerificationAction Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-auth/verificationaction/apex-enum-auth-verificationaction.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-auth-verificationaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f98bfe20a7ae7f04ff3893d3307e8c3ab49dbd9185c591ea3f19273d13eebdd5
products:
  - Salesforce Platform
---

# VerificationAction Enum

Indicates the method that you use to send a one-time password (OTP) to a user during the headless passwordless login flow.

## Usage

Use this enum to specify the user's method of receiving a one-time password when you implement the `Auth.HeadlessUserDiscoveryHandler` interface.

## Enum Values

The following are the values of the `Auth.VerificationAction` enum.

|Value|Description|
|-----|-----------|
|`EMAIL`|Indicates that the user is verifying their identity with email.|
|`SMS`|Indicates that the user is verifying their identity with SMS.|

