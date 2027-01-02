---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a56b7a6b7c54ffe322b761cfca6b98a121b6886784ffe91994d03a9e31eb4461
title: VerificationAction Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-auth/verificationaction/apex-enum-auth-verificationaction.md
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

