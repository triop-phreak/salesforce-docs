---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 092fbe843c8d86847ff38c022d97623b6465874dd24f5de31fe065f2c4e21017
title: Organization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-organization.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-organization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7d875ec98ec85d64e1128b4314863c5bfc244554afd7c84367338e6fc5809a6
products:
  - Salesforce Platform
---
# Organization

Represents key configuration information for an organization.

Executing a SOQL SELECT query returns the value of fields in this object, but no value is visible for some of the fields.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`

## Special Access Rules
- Customer Portal users can't access this object.

## Fields

### Address

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** The compound form of the address. Read-only. See Address Compound Fields for details on compound address fields.

### AllowsSelfServiceLogin

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the organization allows Self-Service login (`true`) or not (`false`).
- **Default value:** false

### ApiBatchItemsLimit

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 24.0

### ApiBatchItemsUsage

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 24.0

### AsyncApexExecutionsLimit

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 24.0

### AsyncApexExecutionsUsage

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 24.0

### City

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** Name of the city for the organization's address.

### ComplianceBccEmail

- **Type:** email
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Email address for compliance blind carbon copies. Limit: 80 characters.

### Country

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Name of the country for the organization's address. Limit: 80 characters.

### CountryCode

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ISO country code for the organization’s address. Enable state and country/territory picklists to use this field. For more information, see [Enable and Disable State and Country/Territory Picklists](https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklist_enable.htm&type=5) in Salesforce Help.

### DailyWebToCaseCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of web form submissions that have been converted to cases for the day.

### DailyWebToCaseLimit

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The maximum number of web form submissions that can be converted to cases per day.

### DailyWebToLeadCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of web form submission that have been converted to leads for the day

### DailyWebToLeadLimit

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The maximum number of web form submissions that can be converted to leads per day.

### DataStorageLimit

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 24.0

### DataStorageUsage

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 24.0

### DefaultAccountAccess

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 10.0
- **Description:** In API version 10.0 and later, represents the default access level for accounts, contracts, and assets. In versions before 10.0, `DefaultAccountAndContactAccess` represented this value.
- **Possible values:**
  - **None** — None
  - **Read** — Read
  - **Edit** — Edit
  - **ControlledByLeadOrContact** — ControlledByLeadOrContact
  - **ControlledByCampaign** — ControlledByCampaign

### DefaultCalendarAccess

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Default access level for calendars. The possible values are listed, followed by the user interface labels in parentheses:
- **Possible values:**
  - **HideDetails** — HideDetails
  - **HideDetailsInsert** — HideDetailsInsert
  - **ShowDetails** — ShowDetails
  - **ShowDetailsInsert** — ShowDetailsInsert
  - **AllowEdits** — AllowEdits

### DefaultCampaignAccess

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 11.0
- **Description:** Default access level for campaigns.
- **Possible values:**
  - **None** — None
  - **Read** — Read
  - **Edit** — Edit
  - **All** — All

### DefaultCaseAccess

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Default access level for cases.
- **Possible values:**
  - **None** — None
  - **Read** — Read
  - **Edit** — Edit
  - **ReadEditTransfer** — ReadEditTransfer

### DefaultContactAccess

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 10.0
- **Description:** Default access level for contacts. In versions before 10.0, `DefaultAccountAndContactAccess` represented this value.

When `DefaultContactAccess` is set to “Controlled by Parent,” you can’t update the `ContactAccessLevel` field.
- **Possible values:**
  - **None** — None
  - **Read** — Read
  - **Edit** — Edit
  - **ControlledByParent** — ControlledByParent

### DefaultCurrencyIsoCode

- **Type:** int
- **Properties:** Filter, Group, Sort, Update

### DefaultLeadAccess

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Default access level for leads.
- **Possible values:**
  - **None** — None
  - **Edit** — Edit
  - **ReadEditTransfer** — ReadEditTransfer

### DefaultLocaleSidKey

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort, Update
- **Description:** Default locale SID key. For more information on picklist options, see [Supported Number, Name, and Address Formats (ICU)](https://help.salesforce.com/s/articleView?id=xcloud.admin_supported_locales.htm) in Salesforce help.

### DefaultOpportunityAccess

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Default access level for opportunities.
- **Possible values:**
  - **None** — None
  - **Read** — Read
  - **Edit** — Edit
  - **ControlledByLeadOrContact** — ControlledByLeadOrContact
  - **ControlledByCampaign** — ControlledByCampaign

### DefaultPricebookAccess

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Default access level for price books. The possible values are listed, followed by the user interface labels in parentheses:
- **Possible values:**
  - **None** — None
  - **Read** — Read
  - **ReadSelect** — ReadSelect

### DefaultTerritoryAccountAccess

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### DefaultTerritoryCaseAccess

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Default access level for cases associated with accounts in territories.
- **Possible values:**
  - **None** — None
  - **Read** — Read
  - **Edit** — Edit
  - **ControlledByLeadOrContact** — ControlledByLeadOrContact
  - **ControlledByCampaign** — ControlledByCampaign

### DefaultTerritoryContactAccess

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 11.0
- **Description:** Default access level for contacts associated with accounts in territories.

When `DefaultContactAccess` is set to “Controlled by Parent” you can’t update this field.
- **Possible values:**
  - **None** — None
  - **Edit** — Edit
  - **ControlledByLeadOrContact** — ControlledByLeadOrContact
  - **ControlledByCampaign** — ControlledByCampaign

### DefaultTerritoryOppAccess

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Default access level for opportunities in territories.

Valid values:
- **Possible values:**
  - **None** — None
  - **Edit** — Edit
  - **ControlledByLeadOrContact** — ControlledByLeadOrContact
  - **ControlledByCampaign** — ControlledByCampaign

### DelegatedAuthenticationServiceUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort, Update

### EmailServicesLimit

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 24.0

### EmailServicesUsage

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 24.0

### Fax

- **Type:** phone
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** Fax number. Limit: 40 characters.

### FileStorageLimit

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 24.0

### FileStorageUsage

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 24.0

### FiscalYearStartMonth

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Number that corresponds to the month that this organization's fiscal year starts.

### FutureRequestsLimit

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 24.0

### FutureRequestsUsage

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 24.0

### GeocodeAccuracy

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort, Update

### HomepageHtml

- **Type:** textarea
- **Properties:** Nillable, Update
- **Description:** The Home tab custom links and company message for this organization.

### InstanceName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 31.0
- **Description:** Read-only. The name of the instance.

### IsReadOnly

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 37.0
- **Default value:** false

### IsSandbox

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 31.0
- **Description:** Read-only. Indicates whether the current organization is a sandbox (`true`) or production (`false`) instance.
- **Default value:** false

### LanguageLocaleKey

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort, Update
- **Description:** The same as `Language`, the two-to-five character code which represents the language and locale ISO code. This controls the language for labels displayed in an application.

### LastWebToCaseDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The last date that a web form submission was converted to a case.

### LastWebToLeadDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The last date that a web form submission was converted to a lead.

### Latitude

- **Type:** double
- **Properties:** Filter, Nillable, Sort, Update
- **Description:** Used with `Longitude` to specify the precise geolocation of an address. Acceptable values are numbers between –90 and 90 up to 15 decimal places. For details on geolocation compound fields, see .

### Longitude

- **Type:** double
- **Properties:** Filter, Nillable, Sort, Update
- **Description:** Used with `Latitude` to specify the precise geolocation of an address. Acceptable values are numbers between –180 and 180 up to 15 decimal places. For details on geolocation compound fields, see .

### MonthlyPageViewsEntitlement

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 17.0
- **Description:** The number of page views allowed for the current calendar month for the sites in your organization. To access this field, Salesforce Sites must be enabled for your organization. This field is generally available in API versions 18.0 and later.

### MonthlyPageViewsUsed

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 17.0
- **Description:** The number of page views used in the current calendar month for the sites in your organization. To access this field, Salesforce Sites must be enabled for your organization. This field is generally available in API versions 18.0 and later.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort, Update
- **Description:** The name of the organization.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Introduced:** API version 36.0
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

### NumKnowledgeService

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 40.0

### OrganizationType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 8.0
- **Description:** Edition of the organization, for example Enterprise Edition or Unlimited Edition.

### Phone

- **Type:** phone
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** Phone number for the organization.

### PostalCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** Postal code for the address of the organization. Limit: 20 characters.

### Preferences&lt;PreferenceName&gt;

- **Type:** boolean
- **Properties:** Filter, Update
- **Description:** One field for each organization preference. If `true`, the named preference is enabled for the organization. The number of available fields varies depending on the features and licenses enabled for the org.

  **tip:** To get a list of available preference fields in SOAP API, use `describeSObjects()`.

### PreferencesRequireOpportunityProducts

- **Type:** boolean
- **Properties:** Filter, Update
- **Description:** Indicates whether opportunities require products (`true`) or not (`false`).

### PreferencesS1BrowserEnabled

- **Type:** boolean
- **Properties:** Filter, Update
- **Introduced:** API version 29.0
- **Description:** Indicates whether the Salesforce mobile web is enabled for all users in your organization (`true`) or is disabled for all users (`false`).

### PreferencesTransactionSecurityPolicy

- **Type:** boolean
- **Properties:** Filter, Update
- **Description:** Indicates whether the Transaction Security feature has been enabled.

This field is available in API version 35.0 — 49.0. As of API version 50.0, this field is removed.

### PrimaryContact

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** Name of the primary contact for the organization. Limit: 80 characters.

### ReceivesAdminInfoEmails

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the organization receives administrator emails (`true`) or not (`false`).
- **Default value:** false

### ReceivesInfoEmails

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the organization receives informational email from Salesforce (`true`) or not (`false`).
- **Default value:** false

### SelfServiceCaseDetailLayoutId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Relationship name:** SelfServiceCaseDetailLayout
- **Relationship type:** relationship
- **Refers to:** Layout

### SelfServiceCasePlural

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The plural version of the term used to represent the Case object in the Self-Service portal.

### SelfServiceCaseSingle

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The singular version of the term used to represent the Case object in the Self-Service portal.

### SelfServiceCaseSubmitLayoutId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Relationship name:** SelfServiceCaseSubmitLayout
- **Relationship type:** relationship
- **Refers to:** Layout

### SelfServiceCaseSubmitRecordTypeId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the record type associated with a case submitted via the Self-Service portal.
- **Relationship name:** SelfServiceCaseSubmitRecordType
- **Relationship type:** relationship
- **Refers to:** [RecordType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-recordtype.html)

### SelfServiceDefaultCaseOrigin

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update

### SelfServiceEmailSenderAddress

- **Type:** email
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The Self-Service email address from which new Self-Service user and password email messages are sent, such as `support@acme.com`.

### SelfServiceEmailSenderName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The name associated with the email address in the `SelfServiceEmailSenderAddress` field, such as `Acme Customer Support`.

### SelfServiceEmailUserOnCaseCreationTemplateId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the email template used when email is sent to a Self-Service user when he or she creates a case.
- **Relationship name:** SelfServiceEmailUserOnCaseCreationTemplate
- **Relationship type:** relationship
- **Refers to:** [EmailTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailtemplate.html)

### SelfServiceEnabledForResponseRules

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the Self-Service portal is enabled for auto-response rules (`true`) or not (`false`).
- **Default value:** false

### SelfServiceFeatureConfig

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** An integer representing the active Self-Service feature configuration for this organization.

### SelfServiceLogoutUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The Web page that displays when a Self-Service user logs out of the Self-Service portal.

### SelfServiceMaxNumSuggestions

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The maximum number of suggested solutions allowed for a Self-Service case.

### SelfServiceNewCommentCheckedByDefault

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort, Update
- **Description:** If `true`, When a customer notification is automatically sent when a new comment is added to a case.
- **Default value:** false

### SelfServiceNewCommentTemplateId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the email template used to send a notification to Self-Service users when a public comment is added to one of their cases.
- **Relationship name:** SelfServiceNewCommentTemplate
- **Relationship type:** relationship
- **Refers to:** [EmailTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailtemplate.html)

### SelfServiceNewPassTemplateId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the email template used when new passwords are generated for Self-Service users.
- **Relationship name:** SelfServiceNewPassTemplate
- **Relationship type:** relationship
- **Refers to:** [EmailTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailtemplate.html)

### SelfServiceNewUserTemplateId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the email template used when new Self-Service users are enabled.
- **Relationship name:** SelfServiceNewUserTemplate
- **Relationship type:** relationship
- **Refers to:** [EmailTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailtemplate.html)

### SelfServicePageHeight

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The maximum height in pixels of Self-Service pages.

### SelfServicePageWidth

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The maximum width in pixels of Self-Service pages.

### SelfServiceSelfClosedCaseStatus

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Sort, Update
- **Description:** The default status for cases closed by Self-Service users.

### SelfServiceSolutionPlural

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The plural version of the term used to represent the Solution object in the Self-Service portal.

### SelfServiceSolutionSingle

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The singular version of the term used to represent the Solution object in the Self-Service portal.

### SelfServiceStyleSheetUrl

- **Type:** url
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The public URL of your organization's Self-Service portal stylesheet.

### SelfServiceTheme

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort, Update

### SelfServiceWelcomePageConfig

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** Integer that represents the welcome page configuration for the Self-Service portal.

### SelfServiceWelcomeText

- **Type:** string
- **Properties:** Filter, Nillable, Sort, Update
- **Description:** The custom welcome message displayed at the top of the Self-Service home page when Self-Service users log in. Limit: 32,000 characters.

### SignupCountryIsoCode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ISO country code specified by the user for a sign-up request.

### SingleEmailMessageLimit

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 24.0

### SingleEmailMessageUsage

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 24.0

### State

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** State of the address of the organization. Limit: 80 characters.

### StateCode

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The ISO state code for the organization’s address.

### StaticResourcesLimit

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 24.0

### StaticResourcesUsage

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 24.0

### Street

- **Type:** textarea
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** Street address for the organization. Limit: 255 characters.

### TimeBasedWorkflowLimit

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 24.0

### TimeBasedWorkflowUsage

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 24.0

### TimeZoneSidKey

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 43.0
- **Description:** Identifies the default time zone of the organization.

### TotalRequestsLimit

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 24.0

### TotalRequestsUsage

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 24.0

### TotalTrustedRequestsLimit

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 24.0

### TotalTrustedRequestsUsage

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 24.0

### TrialExpirationDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 8.0
- **Description:** The date that this organization's trial license expires.

### UiSkin

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 7.0
- **Description:** The user interface theme selected for the organization.

### UsesStartDateAsFiscalYearName

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the calendar year when the fiscal year begins is referred to as the year of the company's fiscal year (`true`) or not (`false`). For example, if the fiscal year begins in February 2006, a `true` value means the fiscal year is FY2006, and a `false` value means the fiscal year is FY2007.
- **Default value:** false

### UsesWebToCase

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether this organization can use Web-to-Case (`true`) or not (`false`).
- **Default value:** false

### UsesWebToLead

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether this organization can use Web-to-Lead (`true`) or not (`false`).
- **Default value:** false

### WebToCaseAssignedEmailTemplateId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 8.0
- **Description:** The ID of the email template used when a new case is assigned to a user via Web-to-Case.
- **Relationship name:** WebToCaseAssignedEmailTemplate
- **Relationship type:** relationship
- **Refers to:** [EmailTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailtemplate.html)

### WebToCaseCreatedEmailTemplateId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 8.0
- **Description:** The ID of the email template used when a new case is created via Web-to-Case.
- **Relationship name:** WebToCaseCreatedEmailTemplate
- **Relationship type:** relationship
- **Refers to:** [EmailTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailtemplate.html)

### WebToCaseDefaultCreatorId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the user specified as the default creator of cases created via Web-to-Case.
- **Relationship name:** WebToCaseDefaultCreator
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### WebToCaseDefaultOrigin

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Description:** The default value for the **Case Origin** field on cases submitted via Web-to-Case. Limit: 40 characters.

### WebToCaseDefaultOwnerId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Relationship name:** WebToCaseDefaultOwner
- **Relationship type:** polymorphic
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### WebToCaseEmailTemplateId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 8.0
- **Relationship name:** WebToCaseEmailTemplate
- **Relationship type:** relationship
- **Refers to:** [EmailTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailtemplate.html)

### WebToLeadDefaultCreatorId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Relationship name:** WebToLeadDefaultCreator
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### WebToLeadDefaultOwnerId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Relationship name:** WebToLeadDefaultOwner
- **Relationship type:** polymorphic
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### WebToLeadEmailTemplateId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 8.0
- **Relationship name:** WebToLeadEmailTemplate
- **Relationship type:** relationship
- **Refers to:** [EmailTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailtemplate.html)

### WorkflowEmailsLimit

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 24.0

### WorkflowEmailsUsage

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 24.0

## Usage

Query this object to obtain information about an organization's settings. Only one organization object exists per organization.

