---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f98aac574c55a8b71c11fafce1305ab67bb3eb010e97d5fdaec6c7d248ed5155
title: LightningLoginEligibility Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-auth/lightninglogineligibility/apex-enum-auth-lightninglogineligibility.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-auth-lightninglogineligibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24640aaccd683b9c34d18e550ddd23678488ba16b6be6df9bc368681e8f7a7db
products:
  - Salesforce Platform
---

# LightningLoginEligibility Enum

Contains a Lightning Login eligibility value used by the `Auth.SessionManagement.getLightningLoginEligibility` method.

## Usage

If you use the Discovery page type, users can verify themselves with Lightning Login. Lightning Login lets internal users log in with Salesforce Authenticator instead of a password. Certain conditions must be met for Lightning Login to succeed.

Call `Auth.SessionManagement.getLightningLoginEligibility` before or after a login attempt to get the eligibility status. You can call after a login attempt to determine why the login attempt failed.

## Enum Values

The following are the values of the `Auth.LightningLoginEligibility` enum.

|Value|Description|
|-----|-----------|
|`ELIGIBLE`|All eligibility conditions are met. The admin has enabled Salesforce Authenticator and Lightning Login, assigned the user Lightning Login user permission, and selected **Allow only for users with the Lightning Login User permission** from the Session Settings Setup page. The user has set up Salesforce Authenticator and enrolled in Lightning Login.|
|`ORG_AUTHENTICATOR_NOT_ENABLED`|The admin hasn’t enabled Salesforce Authenticator.|
|`ORG_PREF_NOT_ENABLED`|The admin hasn’t enabled Lightning Login. The Admin must select **Allow Lightning Login** from the Session Settings Setup page.|
|`USER_AUTHENTICATOR_NOT_CONNECTED`|The user hasn’t set up Salesforce Authenticator.|
|`USER_NOT_ALLOWED`|The admin hasn’t granted the user AllowLightningLogin user permission. Allowing Lightning Login to certain users requires the OnlyLLPermUserAllowed org preference. Admins must select **Allow only for users with the Lightning Login User permission** from the Session Settings Setup page.|
|`USER_NOT_ENROLLED`|The user hasn’t enrolled in Lightning Login.|
|`USER_PERM_NOT_ENABLED`|The admin hasn’t granted the user the Lightning Login Eligible user permission.|

