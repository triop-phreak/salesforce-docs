---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bbea5b05167fbc7939be10e2e6bf335a555fb3d6fe6786558b39f9bb961827c0
title: NetworkAuthApiSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-networkauthapisettings.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-networkauthapisettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64197897d399b0ad44c8c9f0a48f230fe8750b7d50f8e36abade314a6e559f44
products:
  - Salesforce Platform
---

# NetworkAuthApiSettings

Represents the settings that control enablement, access, and security for the Headless Registration Flow, Headless Forgot Password Flow, Headless Passwordless Login Flow, and their associated APIs. This object is available in API version 58.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [NetworkAuthApiSettings](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_networkauthapisettings.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomOtpDeliveryHandlerId`|Class ID|reference| |18| | |
|`DoesForgotPasswordRequireAuth`|Does reset password require authentication|boolean| | | | |
|`DoesPasswordLoginRequireAuth`|Require reCAPTCHA for Username Password|boolean| | | | |
|`DoesPwdlessLoginRequireAuth`|Require authentication for headless passwordless login|boolean| | | | |
|`DoesRegistrationRequireAuth`|Require authentication for registration (Is only authenticated user allowed)|boolean| | | | |
|`HeadlessDiscoveryExecutionUserId`|User ID|reference| |18| | |
|`HeadlessDiscoveryHandlerId`|Class ID|reference| |18| | |
|`Id`|Network Auth API Setting ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsFirstPartyAppsAllowed`|Enable OAuth 2.0 for First Party Applications|boolean| | | | |
|`IsForgotPwdAllowed`|Enable Headless Forgot Password Flow|boolean| | | | |
|`IsForgotPwdEmailTemplateAllowlistingEnabled`|Enable forgot password email template allowlisting|boolean| | | | |
|`IsHeadlessUserRegistrationAllowed`|Enable headless user registration|boolean| | | | |
|`IsPwdlessLoginAllowed`|Enable headless passwordless login|boolean| | | | |
|`IsRecaptchaRequiredForgotPwd`|Require reCAPTCHA for Forgot Password|boolean| | | | |
|`IsRecaptchaRequiredPwdlessLogin`|Require reCAPTCHA for headless passwordless login|boolean| | | | |
|`IsRecaptchaRequiredRgstr`|Require reCAPTCHA for registration|boolean| | | | |
|`IsUniversalClientRgstrAllowed`|Allow self-registration and passwordless login via the Universal Registration API|boolean| | | | |
|`IsUserDisambiguationAllowedForgotPwd`|Enable User Disambiguation Handler for Forgot Password Flow|boolean| | | | |
|`IsUserDisambiguationAllowedUsernamePwd`|Enable User Disambiguation Handler for Username Password Flow|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MaxPasswordResetAttempts`|Maximum reset password attempts allowed|int|9| | | |
|`NetworkId`|Network ID|reference| |18| | |
|`RecaptchaScoreThreshold`|ReCAPTCHA score threshold|double| | |18|0|
|`RecaptchaSecretKey`|ReCAPTCHA secret key|encryptedstring| |1020| | |
|`RegistrationExecutionUserId`|User ID|reference| |18| | |
|`RegistrationHandlerId`|Class ID|reference| |18| | |
|`RegistrationUserDefaultProfileId`|Profile ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

