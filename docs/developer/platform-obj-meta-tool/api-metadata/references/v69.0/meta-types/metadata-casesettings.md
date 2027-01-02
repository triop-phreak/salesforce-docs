---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0bbdda2c0827d3324b07d5726144070ffd48cae9555976aa907e89753800f1b
title: CaseSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-casesettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-casesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 047805cffc1a8bc5e602311c21fb531ea390a4becc112087614f878ce2a827e6
products:
  - Salesforce Platform
---

# CaseSettings

Represents an organization’s case settings, such as the default case owner, which case-related features are enabled, and which Classic email templates are used for various case activities.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

[CaseSettings](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-casesettings.md) values are stored in the `Case.settings` file in the `settings` directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

[CaseSettings](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-casesettings.md) is available in API version 27.0 and later.

## Fields

### aiCaseCommentRefine

- **Type:** boolean
- **Required:** No

### caseAssignNotificationTemplate

- **Type:** string
- **Required:** No
- **Description:** Specifies the email template used for case assignment notifications. The format must be `folderName`/`emailTemplateName`.

Lightning email templates aren’t packageable. We recommend using a Classic email template.

### caseAssignRuleCommunity

- **Type:** boolean
- **Required:** No

### caseAutoProcUser

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to create an automated response record after a customer’s initial email (`true`) or not (`false`).

### caseCloseNotificationTemplate

- **Type:** string
- **Required:** No
- **Description:** Specifies the email template used for case close notifications. The format must be `folderName`/`emailTemplateName`.

Lightning email templates aren’t packageable. We recommend using a Classic email template.

### caseCommentNotificationTemplate

- **Type:** string
- **Required:** No
- **Description:** Specifies the email template used for case comment notifications. The format must be `folderName`/`emailTemplateName`.

Lightning email templates aren’t packageable. We recommend using a Classic email template.

### caseCreateNotificationTemplate

- **Type:** string
- **Required:** No
- **Description:** Specifies the email template used for case create notifications. The format must be `folderName`/`emailTemplateName`.

Lightning email templates aren’t packageable. We recommend using a Classic email template.

### caseDescAttachments

- **Type:** boolean
- **Required:** No

### caseFeedItemSettings

- **Type:** [FeedItemSettings[]](#feeditemsettings-type)
- **Required:** No
- **Introduced:** API version 32.0
- **Description:** Specifies the settings for feed items in feed-based case page layouts.

### caseFeedReadUnreadLtng

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether unread feed items are shown in bold in Lightning Experience (`true`) or not (`false`).

### caseMergeInLightning

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Case Merge is enabled in Lightning Experience (`true`) or not (`false`).

### caseTimelineConfigs

- **Type:** boolean
- **Required:** No

### closeCaseThroughStatusChange

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether `Closed` is included in the Case Status field on case edit pages (`true`) or not (`false`).

### defaultCaseFeedLayoutOn

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the default Case Feed layout is used in the org (`true`) or not (`false`).

### defaultCaseOwner

- **Type:** string
- **Required:** No
- **Description:** Specifies the default owner of a case when assignment rules fail to locate an owner.

### defaultCaseOwnerType

- **Type:** string
- **Required:** No
- **Description:** Specifies whether the default case owner is a user or a queue.

### defaultCaseUser

- **Type:** string
- **Required:** No
- **Description:** Specifies the user listed in the Case History related list for automated case changes from:

- Assignment rules
- Escalation rules
- On-Demand Email-to-Case
- Cases logged in the Self-Service portal

Lightning email templates aren’t packageable. We recommend using a Classic email template.

### emailActionDefaultsHandlerClass

- **Type:** string
- **Required:** No
- **Description:** Use this Apex class name to provide default values for the email action.

### emailToCase

- **Type:** [EmailToCaseSettings](#emailtocasesettings-type)
- **Required:** No
- **Description:** The organization's Email-to-Case settings.

### enableCaseCommentTranslation

- **Type:** boolean
- **Required:** No

### enableCaseFeed

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Case Feed is enabled (`true`) or not (`false`).

### enableCaseSwarming

- **Type:** boolean
- **Required:** No

### enableCollapseEmailThread

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** Indicates whether earlier messages in an email thread are removed from email feed items (`true`) or not (`false`).

### enableDraftEmails

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether draft emails are enabled (`true`) or not (`false`). Enabling email drafts requires that Case Feed and Email-to-Case are also enabled.

### enableEarlyEscalationRuleTriggers

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether early triggers on escalation rules are enabled (`true`) or not (`false`).

### enableEmailActionDefaultsHandler

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Email Action Default Handler setting is enabled (`true`) or not (`false`). Use this setting to select an Apex class to load a default template or to specify the default target fields for the email action.

### enableEmailContactOnCasePost

- **Type:** boolean
- **Required:** No
- **Description:** If `true`, the case contact is notified by email when someone makes an externally visible post on a case in an Experience Builder site.

### enableEscalateQfiToCaseInternal

- **Type:** boolean
- **Required:** No
- **Description:** If `true`, moderators can create cases from Question feed items in Chatter in your organization.

### enableEscalateQfiToCaseNetworks

- **Type:** boolean
- **Required:** No
- **Description:** If `true`, moderators can create cases from Question feed items in Chatter in all Experience Builder sites where Chatter Questions is enabled.

### enableExtNetworksCaseFeedEnabled

- **Type:** boolean
- **Required:** No
- **Description:** If `true`, site members can see case-related emails, comments, and updates in the case feed.

### enableModernSlackSwarming

- **Type:** boolean
- **Required:** No

### enableMultiLangSolnSrchCSS

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether multilingual searching for Solutions in self-service portals is enabled (`true`) or not (`false`).

### enableMultiLangSolnSrchPKB

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether multilingual searching for public Solutions is enabled (`true`) or not (`false`).

### enableMultiLangSolution

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether multilingual Solutions are enabled (`true`) or not (`false`).

### enableNewEmailDefaultTemplate

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether default email templates are enabled (`true`) or not (`false`). Default email templates are available only if draft emails are enabled.

Lightning email templates aren’t packageable. We recommend using a Classic email template.

### enableSlackSwarmingPhasedRollout

- **Type:** boolean
- **Required:** No

### enableSolutionCategory

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether browsing for Solutions is enabled (`true`) or not (`false`).

### enableSolutionInlineCategory

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether using inline Solutions category breadcrumbs is enabled (`true`) or not (`false`).

### enableSolutionShortSummary

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Solutions summaries are enabled (`true`) or not (`false`).

### enableSuggestedArticlesApplication

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Suggested Articles list appears on case pages. (`true`) or not (`false`). Is only valid if `enableSuggestedSolutions`=`false`.

### enableSuggestedArticlesCustomerPortal

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Suggested Articles list appears on customer portal pages (`true`) or not (`false`). Is only valid if `enableSuggestedSolutions`=`false`.

### enableSuggestedArticlesPartnerPortal

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Suggested Articles list appears on partner portal pages (`true`) or not (`false`). Is only valid if `enableSuggestedSolutions`=`false`.

### enableSuggestedSolutions

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the View Suggested Solutions or Find Articles button appears on case detail pages (`true`) or not (`false`). Is only valid if `enableSuggestedArticlesApplication`, `enableSuggestedArticlesCustomerPortal`, and `enableSuggestedArticlesPartnerPortal`=`false`.

### enhancedCaseMerge

- **Type:** boolean
- **Required:** No

### escalateCaseBefore

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether early triggers are enabled to escalate a case (`true`) or not (`false`).

### genericMessageEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether generic messages are enabled (`true`) or not (`false`).

### hidePublicInCaseComment

- **Type:** boolean
- **Required:** No

### keepCaseMergeRecords

- **Type:** boolean
- **Required:** No
- **Description:** If `true`, duplicate cases aren’t deleted after a case merge.

### keepRecordTypeOnAssignmentRule

- **Type:** boolean
- **Required:** No
- **Description:** When applying assignment rules to manually created records, indicates whether to keep the existing record type (`true`) or to override the existing record type with the assignee’s default record type (`false`).

### newEmailDefaultTemplateClass

- **Type:** string
- **Required:** No
- **Description:** Specifies the Apex class that defines the default email template for new email messages in Case Feed. This field appears only when `enableNewEmailDefaultTemplate``=true`.

Lightning email templates aren’t packageable. We recommend using a Classic email template.

### notifyContactOnCaseComment

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether contacts who aren’t members of your Self-Service portal can be notified when a new comment is added to a case (`true`) or not (`false`).

### notifyDefaultCaseOwner

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the default case owner is notified when assigned a new case (`true`) or not (`false`).

### notifyOwnerOnCaseComment

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the case owner is notified when a comment is added to a case (`true`) or not (`false`).

### notifyOwnerOnCaseOwnerChange

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the `Send Notification Email` checkbox on cases is automatically selected when users change a case owner to another user (`true`).

### omniChnlCaseMrgFix

- **Type:** boolean
- **Required:** No

### predictiveSupportEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether predictive support is enabled (`true`) or not (`false`).

### rtaCaseComment

- **Type:** boolean
- **Required:** No

### rtaCaseDescFieldAccess

- **Type:** boolean
- **Required:** No

### rtaCaseDescription

- **Type:** boolean
- **Required:** No

### showEmailAttachmentsInCaseAttachmentsRL

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 40.0
- **Description:** Indicates whether the case Attachments related list shows email attachments. If `true`, the page displays an email icon next to each attachment from an email in the Attachments related list for cases. The related list’s list view also includes a Source column that identifies the attachment’s origin. If `false`, email attachments aren’t displayed in the Attachments related list for cases.

### showFewerCloseActions

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the **Save & Close** button on case edit pages and the **Cls** link on Cases related lists are hidden (`true`) or shown (`false`).

### systemUserEmail

- **Type:** string
- **Required:** No
- **Description:** Specifies the email address used when the default case user is the system user.

### useSystemEmailAddress

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whom case comment, case attachment, and case assignment email notifications appear to be sent from. Use `true` to show notifications as sent from a system address. Use `false` to show notifications as sent from the user or contact who is updating the case.

### useSystemUserAsDefaultCaseUser

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the system user is used as the automated case user (`true`) or not (`false`). If false, then you must specify a value for the `defaultCaseUser` field.

### visibleInCssCheckbox

- **Type:** boolean
- **Required:** No
- **Description:** Sets the default visibility of a case as indicated by the Visible in CSS option on the case edit page. If `false`, the case is visible in CSS by default. If `true`, CSS visibility is off.

### webToCase

- **Type:** [WebToCaseSettings](#webtocasesettings-type)
- **Required:** No
- **Description:** The organization's Web-to-Case settings.

## EmailToCaseRoutingAddress Type

Represents an organization's Email-to-Case routing address.

### Fields

#### addressType

- **Type:** EmailToCaseRoutingAddressType (enumeration of type string)
- **Required:** No
- **Description:** Specifies the type of Email-to-Case routing address.
- **Possible values:**
  - **EmailToCase** — A routing address used with Email-to-Case or On-Demand Email-to-Case.
  - **Outlook** — A routing address used with Salesforce for Outlook to create cases from Outlook. Requires that On-Demand Email-to-Case is enabled.

#### authorizedSenders

- **Type:** string
- **Required:** No
- **Description:** Specifies the email addresses or domains from which On-Demand Email-to-Case can receive email. Include multiple entries in a comma-separated list.

#### botEmailDefinition

- **Type:** string
- **Required:** No

#### caseOrigin

- **Type:** string
- **Required:** No
- **Description:** Specifies the default case origin for cases created through this routing address.

#### caseOwner

- **Type:** string
- **Required:** No
- **Description:** Specifies the default owner of cases created through this routing address. The case owner can be either a user or a queue. Specify the case owner using a Salesforce username.

Specifying a case owner here in the routing address sets a value of `defaultCaseOwner` in CaseSettings.

#### caseOwnerType

- **Type:** string
- **Required:** No
- **Description:** Specifies whether the default case owner is a user or a queue.

#### casePriority

- **Type:** string
- **Required:** No
- **Description:** Specifies the default case priority for cases created through this routing address.

#### createTask

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a task is automatically assigned to the case owner when a case is created through an email (`true`) or not (`false`).

#### emailAddress

- **Type:** string
- **Required:** No
- **Description:** Specifies the email address used to route email messages that are submitted as cases.

#### emailServicesAddress

- **Type:** string
- **Required:** No
- **Description:** Specifies the Salesforce-generated routing address used for setting up Email-to-Case forwarding. This field value is read-only and can't be modified.

#### fallbackQueue

- **Type:** string
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** Defines which queue to use when emails can’t be routed with the specified Omni-Channel flow. This queue must use Case as the service channel object.

#### isPermsetControlled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 61.0
- **Description:** Indicates whether users’ access to the email routing address is controlled by a permission set. If `true`, only users with access via a permission set can use the routing address to send emails.

#### isVerified

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the customer has verified the routing address (typically by clicking a confirmation email). This field value is read-only and can't be modified.

#### newEntityRecordType

- **Type:** string
- **Required:** No
- **Description:** Sets the Case Record Type used for new Cases that are created from emails sent to that specific routing address.

If not provided, Salesforce uses the org’s default Case Record Type for the user/context handling Email-to-Case. Ensure the record type exists and is active on Case.

#### routingFlow

- **Type:** string
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** Specifies the name of an Omni-Channel flow that routes cases generated in Email-to-Case.

#### routingName

- **Type:** string
- **Required:** No
- **Description:** Specifies the name of the Email-to-Case routing address.

#### saveEmailHeaders

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether email routing and envelope information are saved (`true`) or not (`false`).

#### taskStatus

- **Type:** string
- **Required:** No
- **Description:** Specifies the default status on tasks automatically assigned to the case owner when email is submitted as a case. Only applies if `createTask` is set to `true`.

## EmailToCaseSettings Type

Represents an organization's Email-to-Case settings.

### Fields

#### enableE2CAdvancedSecurity

- **Type:** boolean
- **Required:** No

#### enableE2CAttachmentAsFile

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to save attachments sent using Email-to-Case as Salesforce Files (`true`) or not (`false`).

#### enableE2CDeduplicateAttachments

- **Type:** boolean
- **Required:** No
- **Description:** When Email-to-Case receives an inbound email to thread to an existing case, attachments in the email that already exist on the case are not saved as new records and are instead linked to the new email (`true`).

#### enableE2CExternalServer

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether emails can be sent via an external service such as Gmail or Outlook, rather than the Salesforce email service (`true`). External outbound email services are available in Lightning Experience only.

#### enableE2CSourceTracking

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Set Case Source to Email is enabled (`true`) or not (`false`). After you enable this setting, the **Case Source** field is updated to `Email` for all cases that originate from Email-to-Case. Associated emails are marked as `Read` when the agent opens the case.

#### enableEmailToCase

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Email-to-Case is enabled (`true`) or not (`false`). **Note:** After Email-to-Case is enabled, it can't be disabled.

#### enableHtmlEmail

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether HTML email is enabled (`true`) or not (`false`).

#### enableNewToReadTriggers

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the email status change invokes triggers when emails open in Case feeds or from Email Message records in Lightning (`true`) or not (`false`).

#### enableOnDemandEmailToCase

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether On-Demand Email-to-Case is enabled (`true`) or not (`false`).

#### enableThreadIDInBody

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Thread ID for a case is inserted in the body of an email (`true`) or not (`false`). This is applicable only to orgs that do not use Lightning Threading.

#### enableThreadIDInSubject

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Thread ID for a case is inserted in the subject line of an email (`true`) or not (`false`). This is applicable only to orgs that do not use Lightning Threading.

#### enableThreadTokenInBody

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a threading token is appended in the email body when agents send an email from a Lightning email composer (`true`) or not (`false`). This is applicable only to orgs using Lightning Threading.

#### enableThreadTokenInSubject

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a threading token is appended in the email subject when agents send an email from a Lightning email composer (`true`) or not (`false`). This is applicable only to orgs using Lightning Threading.

#### movingEmailEnabled

- **Type:** boolean
- **Required:** No

#### notifyOwnerOnNewCaseEmail

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the owner of a case receives a notification when a new email related to the case is received (`true`) or not (`false`).

#### notifySenderE2CError

- **Type:** boolean
- **Required:** No

#### overEmailLimitAction

- **Type:** EmailToCaseOnFailureActionType (enumeration of type string)
- **Required:** No
- **Description:** Specifies what happens to email messages that are received after an organization exceeds its daily Email-to-Case limits.
- **Possible values:**
  - **Bounce**
  - **Discard**
  - **Requeue**

#### preQuoteSignature

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the user signature is inserted after the reply but before the email thread in an outbound email (`true`) or at the end of the email (`false`).

#### replyWithNewContentOnly

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether previous thread content in excluded from replies, to reduce the size of outgoing emails (`true`) or not (`false`).

#### routingAddresses

- **Type:** [EmailToCaseRoutingAddress[]](#emailtocaseroutingaddress-type)
- **Required:** No
- **Description:** The organization's Email-to-Case routing addresses and their attributes. Removing an address from this list deletes it from the target org.

#### showGeneratedEmailCheckbox

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether senders are required to confirm that they reviewed emails written by Einstein (`true`) or not (`false`).

#### showServiceEmailOpenPrompt

- **Type:** boolean
- **Required:** No

#### showWordCountInComposer

- **Type:** boolean
- **Required:** No

#### unauthorizedSenderAction

- **Type:** EmailToCaseOnFailureActionType (enumeration of type string)
- **Required:** No
- **Description:** Specifies what happens to email messages received from invalid senders.
- **Possible values:**
  - **Bounce**
  - **Discard**

#### useEmailHeadersForThreading

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether metadata from incoming emails is used to match replies with cases if token-based threading doesn't produce a match (`true`) or not (`false`).

## FeedItemSettings Type

Represents an organization's feed item settings. Available in API version 32.0 and later.

| Field Name | Field Type | Description |
| --- | --- | --- |
| `characterLimit` | int | Specifies the maximum number of characters displayed for each feed item. |
| `collapseThread` | boolean | Removed. Indicates whether earlier messages in an email thread are removed from email feed items (`true`) or not (`false`).<br>Available in API versions 27.0 to 46.0. |
| `displayFormat` | FeedItemDisplayFormat (enumeration of type string) | Indicates how email feed items are displayed. Valid values are:<br><ul><li>`Default`—Blank lines in email feed items are displayed.</li><li>`HideBlankLines`—Blank lines in email feed items aren’t displayed.</li></ul> |
| `feedItemType` | FeedItemType (enumeration of type string) | The type of feed item to which the settings apply. For `FeedItemSettings`, the only valid `feedItemType` value is `EmailMessageEvent`. |

### Fields

#### characterLimit

- **Type:** int
- **Required:** No

#### displayFormat

- **Type:** FeedItemDisplayFormat (enumeration of type string)
- **Required:** No

#### feedItemType

- **Type:** FeedItemType (enumeration of type string)
- **Required:** Yes

## WebToCaseSettings Type

Represents an organization's Web-to-Case settings.

### Fields

#### caseOrigin

- **Type:** string
- **Required:** No
- **Description:** Specifies the default case origin for cases created through this web form. Applies only if `enableWebToCase` is set to `true`.

#### defaultResponseTemplate

- **Type:** string
- **Required:** No
- **Description:** Specifies the default template used for email responses to cases that are submitted through a Self-Service portal. Applies only if `enableWebToCase` is set to `true`.

Lightning email templates aren’t packageable. We recommend using a Classic email template.

#### enableWebToCase

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Web-to-Case is enabled (`true`) or not (`false`).

## Declarative Metadata Sample Definition

This code sample is an example of a case settings file.

```
<?xml version="1.0" encoding="UTF-8"?>
<CaseSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <caseAssignNotificationTemplate>
        unfiled$public/SupportCaseAssignmentNotification
    </caseAssignNotificationTemplate>
    <caseCloseNotificationTemplate>
        unfiled$public/SupportCaseCloseNotification
    </caseCloseNotificationTemplate>
    <caseCommentNotificationTemplate>
        unfiled$public/SupportCaseCommentNotification
    </caseCommentNotificationTemplate>
    <caseCreateNotificationTemplate>
        unfiled$public/SupportCaseCreateNotification
    </caseCreateNotificationTemplate>
    <closeCaseThroughStatusChange>true</closeCaseThroughStatusChange>
    <defaultCaseOwner>admin@acme.com</defaultCaseOwner>
    <defaultCaseOwnerType>User</defaultCaseOwnerType>
    <defaultCaseUser>admin@acme.com</defaultCaseUser>
    <emailToCase>
        <enableEmailToCase>true</enableEmailToCase>
        <enableHtmlEmail>false</enableHtmlEmail>
        <enableOnDemandEmailToCase>true</enableOnDemandEmailToCase>
        <enableThreadIDInBody>true</enableThreadIDInBody>
        <enableThreadIDInSubject>true</enableThreadIDInSubject>
        <notifyOwnerOnNewCaseEmail>false</notifyOwnerOnNewCaseEmail>
        <overEmailLimitAction>Bounce</overEmailLimitAction>
        <preQuoteSignature>true</preQuoteSignature>
        <routingAddresses>
            <addressType>EmailToCase</addressType>
            <authorizedSenders>user@acme.com</authorizedSenders>
            <caseOrigin>Email</caseOrigin>
            <casePriority>Medium</casePriority>
            <createTask>true</createTask>
            <emailAddress>support@acme.com</emailAddress>
            <routingName>EmailToCaseRoutingAddress1</routingName>
            <saveEmailHeaders>true</saveEmailHeaders>
            <taskStatus>Not Started</taskStatus>
        </routingAddresses>
        <routingAddresses>
            <addressType>Outlook</addressType>
            <authorizedSenders>user@acme.com</authorizedSenders>
            <caseOrigin>Email</caseOrigin>
            <caseOwner>admin@acme.com</caseOwner>
            <caseOwnerType>User</caseOwnerType>
            <casePriority>High</casePriority>
            <routingName>OutlookRoutingAddress1</routingName>
        </routingAddresses>
        <unauthorizedSenderAction>Discard</unauthorizedSenderAction>
    </emailToCase>
    <enableCaseFeed>true</enableCaseFeed>
    <enableDraftEmails>true</enableDraftEmails>
    <enableEarlyEscalationRuleTriggers>true</enableEarlyEscalationRuleTriggers>
    <enableNewEmailDefaultTemplate>true</enableNewEmailDefaultTemplate>
    <enableSuggestedArticlesApplication>true</enableSuggestedArticlesApplication>
    <enableSuggestedArticlesCustomerPortal>true</enableSuggestedArticlesCustomerPortal>
    <enableSuggestedArticlesPartnerPortal>false</enableSuggestedArticlesPartnerPortal>
    <enableSuggestedSolutions>false</enableSuggestedSolutions>
    <keepRecordTypeOnAssignmentRule>true</keepRecordTypeOnAssignmentRule>
    <newEmailDefaultTemplateClass>CaseTemplateController</newEmailDefaultTemplateClass>
    <notifyContactOnCaseComment>true</notifyContactOnCaseComment>
    <notifyDefaultCaseOwner>true</notifyDefaultCaseOwner>
    <notifyOwnerOnCaseComment>true</notifyOwnerOnCaseComment>
    <notifyOwnerOnCaseOwnerChange>false</notifyOwnerOnCaseOwnerChange>
    <showFewerCloseActions>false</showFewerCloseActions>
    <useSystemEmailAddress>true</useSystemEmailAddress>
    <webToCase>
        <caseOrigin>Web</caseOrigin>
        <defaultResponseTemplate>unfiled$public/SupportCaseResponse</defaultResponseTemplate>
        <enableWebToCase>true</enableWebToCase>
    </webToCase>
</CaseSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Case</members>
        <name>Settings</name>
    </types>
    <version>47.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

