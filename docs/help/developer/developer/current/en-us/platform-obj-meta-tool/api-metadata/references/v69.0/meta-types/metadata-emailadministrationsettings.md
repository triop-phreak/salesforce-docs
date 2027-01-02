---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2ae3be98a5264d1ffd998230b961f01b78810a4c7da691f161566c130ac1444
title: EmailAdministrationSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-emailadministrationsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-emailadministrationsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8cf385bec4de3d038ef122bb57a2118b02fb79f4826035fae417c93b8020e46
products:
  - Salesforce Platform
---

# EmailAdministrationSettings

Represents an organization’s email administration settings, including email deliverability, security compliance, relay configurations, and system notifications.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

EmailAdministrationSettings values are stored in the `EmailAdminstration.settings` file in the `settings` directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 47.0.

## Fields

### enableComplianceBcc

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a copy of each outbound email message is sent to an email address you specify (`true`) or not (`false`). This field has a default value of `false`.

**note:** To use this feature, you must specify an email address in Compliance BCC Email in Setup.

### enableEmailConsentManagement

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Enforce Email Privacy Settings is enabled `(true)` or not `(false)`. When enabled, Salesforce respects each recipient’s email privacy preferences. Default value is `false`.

### enableEmailSenderIdCompliance

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether outgoing emails comply with Sender ID email protocols (`true`) or not (`false`). This field has a default value of `false`. To enable this preference, enableEmailSpfCompliance` must be set to true`.

**note:** Evaluate the multiple standard email security protocols (SPF, DKIM, and DMARC) supported by Salesforce before you enable this setting.

### enableEmailSpfCompliance

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether outgoing emails comply with Sender Policy Framework (SPF) email authentication (`true`) or not (`false`). This field has a default value of `true`.

### enableEmailToSalesforce

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Email to Salesforce is enabled (`true`) or disabled (`false`). This field has a default value of `false`.

### enableEmailTrackingIPBlocklist

- **Type:** boolean
- **Required:** No

### enableEmailWorkflowApproval

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users can respond to email approval requests directly from their email (`true`) or not (`false`). This field has a default value of `false`. See [Considerations for Email Approval](https://help.salesforce.com/articleView?id=approvals_email_limitations.htm) before enabling this field.

### enableEnhancedEmailEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Enhanced Email is enabled `(true)` or not `(false)`. Default value is `true`.

### enableHandleBouncedEmails

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether emails sent from Salesforce to an invalid email address bounce back to Salesforce (`true`) or not (`false`) . This field has a default value of `true`. With bounce handling enabled, reps know which lead, contact, or person account has a bad email address, and they know which specific email wasn’t delivered.

### enableHtmlEmail

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users receive Email-To-Case emails in HTML format (`true`) or receive a text version instead (`false`). This field has a default value of `false`. When this field is set to `true`, users receive a warning message about potential malicious HTML before they view incoming HTML email content.

### enableInternationalEmailAddresses

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 49.0
- **Description:** Indicates whether non-Latin-based characters are allowed in email addresses (`true`) or not (`false`) when sending emails to and from Salesforce. This field has a default value of `true` in orgs created in Summer '20 or later. In orgs created in Spring '20 or earlier, the default value is `false`.

**note:** Review the Email Address Internationalization prerequisites and considerations in Salesforce Help before enabling this setting.

### enableListEmailLogActivities

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Salesforce logs sent list emails as activities `(true)` or not `(false)`. Default value is `true`.

### enableResendBouncedEmails

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the system forwards a copy of each bounced email message to the sender (`true`) or only displays the bounce alert (`false`). This field has a default value of `false`. To enable this preference, enableHandleBouncedEmails` must be set to true`.

### enableRestrictTlsToDomains

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the selected Transport Layer Security (TLS) setting applies only to specific domains (`true`) or applies to all domains (`false`). This field has a default value of `false`.

**note:** To enable this preference, you must specify a TLS Setting other than Preferred and provide the comma-separated list of domains through Deliverability in Setup. When this field is set to `true` , any domains not in the list use the system default TLS Setting of Preferred.

### enableSendThroughGmailPref

- **Type:** boolean
- **Required:** No
- **Description:** Deprecated.

### enableSendViaExchangePref

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users can use Office 365 to send emails `(true)` or not `(false)`. Default value is `false`.

### enableSendViaGmailPref

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users can use Gmail to send emails `(true)` or not `(false)`. Default value is `false`.

### enableTinyMceSalesEmailEnabled

- **Type:** boolean
- **Required:** No

### enableUseOrgFootersForExtTrans

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether emails sent through external email services (such as Gmail or Office 365) include the Salesforce footer (`true`) or not (`false`). This field has a default value of `false`.

### enableVerifyEmailDomainByDkim

- **Type:** boolean
- **Required:** No

### sendEmailsEvenWhenAutomationUpdatesSameRecord

- **Type:** boolean
- **Required:** No

### sendMassEmailNotification

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users receive an auto-generated status email from Salesforce for each mass email they send (`true`) or not (`false`). This field has a default value of `true`.

### sendTextOnlySystemEmails

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether all system emails are sent via text only (`true`) or allow other formats (`false`). This field has a default value of `false`.

## Declarative Metadata Sample Definition

The following is an example of an EmailAdministrationSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
                <EmailAdministrationSettings xmlns="http://soap.sforce.com/2006/04/metadata">
                <enableEmailWorkflowApproval>false</enableEmailWorkflowApproval>
                <enableComplianceBcc>false</enableComplianceBcc>
                <enableEmailSenderIdCompliance>false</enableEmailSenderIdCompliance>
                <enableEmailSpfCompliance>true</enableEmailSpfCompliance>
                <enableEmailToSalesforce>false</enableEmailToSalesforce>
                <enableHandleBouncedEmails>true</enableHandleBouncedEmails>
                <enableHtmlEmail>true</enableHtmlEmail>
                <enableInternationalEmailAddresses>true</enableInternationalEmailAddresses>
                <enableResendBouncedEmails>false</enableResendBouncedEmails>
                <enableRestrictTlsToDomains>false</enableRestrictTlsToDomains>
                <sendMassEmailNotification>true</sendMassEmailNotification>
                <sendTextOnlySystemEmails>false</sendTextOnlySystemEmails>
                <enableUseOrgFootersForExtTrans>false</enableUseOrgFootersForExtTrans>
                <enableSendViaGmailPref>false</enableSendViaGmailPref>
                <enableSendViaExchangePref>true</enableSendViaExchangePref>
                <enableListEmailLogActivities>false</enableListEmailLogActivities>
                <enableEnhancedEmailEnabled>false</enableEnhancedEmailEnabled>
                <enableEmailConsentManagement>false</enableEmailConsentManagement>
                </EmailAdministrationSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
                <Package xmlns="http://soap.sforce.com/2006/04/metadata">
                <types>
                <members>EmailAdministration</members>
                <name>Settings</name>
                </types>   
                <version>49.0</version>
                </Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

