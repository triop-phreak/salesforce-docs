---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35ad71c4aa8749f7d04328af16863f231ecc5c57dd628c8b5c5f04e516858f1a
title: SessionLevel Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-auth/sessionlevel/apex-enum-auth-sessionlevel.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-auth-sessionlevel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c0b66b148842cc41552935f0dc2867934a7d35835780ee50fd308b4ff114763
products:
  - Salesforce Platform
---

# SessionLevel Enum

An `Auth.SessionLevel` enum value is used by the `SessionManagement.setSessionLevel` method.

## Namespace

[Auth](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-auth.md)

## Enum Values

|Value|Description|
|-----|-----------|
|`LOW`|The user’s security level for the current session meets the lowest requirements. <br/>This low level is not available, nor used, in the Salesforce UI. User sessions through the Salesforce UI are either standard or high assurance. You can set this level using the API, but users assigned this level will experience unpredictable and reduced functionality in their Salesforce organization.|
|`STANDARD`|The user’s security level for the current session meets the Standard requirements set in the current organization Session Security Levels.|
|`HIGH_ASSURANCE`|The user’s security level for the current session meets the High Assurance requirements set in the current organization Session Security Levels.|

## Usage

With session-level security, you control user access to features that support it, such as connected apps and reporting. For example, you can customize an organization’s Session Settings to require users to log in with multi-factor authentication (MFA) to get a High Assurance session. Then, you can restrict access to a specific connected app by requiring a High Assurance session level in the settings for the connected app.

