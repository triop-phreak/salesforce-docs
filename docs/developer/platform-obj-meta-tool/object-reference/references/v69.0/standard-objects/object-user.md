---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f242ba804286674126807e822ed5641f08b33d2f0651ca58ec017b74d5eee4ed
title: User
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-user.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2606733c64f7ff34bfebfa9e64e3f612e487c9f9292287889cf851045aa19fc
products:
  - Salesforce Platform
---
# User

Represents a user in your organization.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules
- - To create or update a User record, you must have the Manage Internal Users permission. If the user is a Customer Portal user, you must have the Manage Customer Users permission. If the user is a partner portal user, you must have the Manage External Users permission. But the `describeSObjects` call always returns `createable` as `true`.
- If digital experiences is enabled, to create or update external users for Customer Portal, partner portal, or Experience Cloud sites, you must also have the Manage External Users permission.
- Information in hidden fields in a user's profile isn’t searchable by external users (with a portal profile) in an Experience Cloud site. For example, if a user in a site has a hidden email address and an external user searches for it, the user record isn’t returned in the search results. Hidden field values also aren’t returned when external users perform searches on nonhidden fields. So if an external user searches for a user's name (can’t be hidden), any hidden field values associated with the user record such as a hidden email address aren’t returned in the search results.
  But internal users belonging to the same Experience Cloud site can search for and view hidden field values in search results.
- When requested by portal users, queries that look up to the User object, such as `owner.name` or `owner.email` sometimes don’t return values when the portal user making the request doesn’t have Read access to the User record being queried.
  The behavior depends on the number of domains associated with the lookup field. If the object can look up to more than one domain, `owner.name` returns a value, but other detail fields don’t. For example, Case owner can look up to the User or Queue objects. In this case, portal users can see only the value of `owner.name`. Other User detail fields, such as `owner.email` or `owner.phone` don’t return a value.
  If the object can look up to only a single domain, such as Account owner, then no detail fields return values, including `owner.name`.
- To change ownership of a record by updating its `OwnerId` field, you must have both the Transfer Record permission and Read access to the User record of the new record owner.
- To view the `NumberOfFailedLogins` field, you must have the Manage User permission.

## Fields

### AboutMe

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 18.0
- **Description:** Information about the user, such as areas of interest or skills. This field is available even if Chatter is disabled.

### AccountId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 17.0
- **Description:** ID of the Account associated with a Customer Portal user.

This field is null for Salesforce users.

This is a relationship field.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### ActiveAccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### Address

- **Type:** address
- **Properties:** Filter, Nillable
- **Description:** The compound form of the address. Read-only. See Address Compound Fields for details on compound address fields.

### AdminPermissions1

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### AdminPermissions2

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update

### AdminType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### Alias

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The user’s alias. For example, `jsmith`.

### BadgeText

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 32.0
- **Description:** The Experience Cloud site role, displayed on the user profile page just below the user name.

### BannerPhotoId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 36.0
- **Relationship name:** BannerPhoto
- **Relationship type:** relationship
- **Refers to:** Photo

### BannerPhotoUrl

- **Type:** url
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 36.0
- **Description:** The URL for the user's banner photo.

### CallCenterId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 8.0
- **Description:** If Salesforce CRM Call Center is enabled, represents the call center that this user is assigned to.
- **Relationship name:** CallCenter
- **Relationship type:** relationship
- **Refers to:** [CallCenter](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-callcenter.html)

### City

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The city associated with the user. Up to 40 characters allowed.

### CommunityNickname

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Introduced:** API version 14.0
- **Description:** Unique name used to identify this user in the Experience Cloud site.

### CompanyName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The name of the user’s company.

### ContactId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 8.0
- **Description:** ID of the Contact associated with this account. The contact must have a value in the `AccountId` field or an error occurs.

This is a relationship field.
- **Relationship name:** Contact
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### Country

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The country associated with the user. Up to 80 characters allowed.

### CountryCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ISO country code associated with the user.

### DefaultCurrencyIsoCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The user's default currency setting for new records. For example, if a user in France sets `DefaultCurrencyIsoCode` to euros, then that’s their default currency.

Only applicable for organizations that use multiple currencies.

### DefaultDivision

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** This record’s default division. Only applicable if divisions are enabled.

### DefaultGroupNotificationFrequency

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 21.0
- **Description:** Required. The default frequency for sending the user's Chatter group email notifications when the user joins groups. The default value is `N`. For Professional, Enterprise, Unlimited, and Developer Edition organizations that existed before API version 22.0, the default value remains `D`.
- **Possible values:**
  - **P** — P — Email on every post
  - **D** — D — Daily digests
  - **W** — W — Weekly digests
  - **N** — N — Never

### DelegatedApproverId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 8.0
- **Description:** Id of the user who is a delegated approver for this user.
- **Relationship name:** DelegatedApprover
- **Relationship type:** polymorphic
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Department

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The company department associated with the user.

### DigestFrequency

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 20.0
- **Description:** Required. The send frequency of the user’s Chatter personal email digest.The default value is `D`.
- **Possible values:**
  - **D** — D
  - **W** — W
  - **N** — N

### Email

- **Type:** email
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. The user’s email address.

### EmailEncodingKey

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. The email encoding for the user, such as `ISO-8859-1` or `UTF-8`.

### EmailPreferencesAutoBcc

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Determines whether the user receives copies of sent emails. This option applies only if compliance BCC emails aren’t enabled.

### EmailPreferencesAutoBccStayInTouch

- **Type:** boolean

### EmailPreferencesStayInTouchReminder

- **Type:** boolean

### EmployeeNumber

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The user’s employee number.

### EndDay

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 63.0
- **Description:** The time of day that the user generally stops working. Used to define the times that display in the user’s calendar.

### Extension

- **Type:** phone
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 8.0
- **Description:** The user’s phone extension number.

### Fax

- **Type:** phone
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The user’s fax number.

### FederationIdentifier

- **Type:** string
- **Properties:** Create, Filter, idLookup, Nillable, Sort, Update
- **Introduced:** API version 13.0
- **Description:** Indicates the value that must be listed in the `Subject` element of a Security Assertion Markup Language (SAML) IDP certificate to authenticate the user for a client application using single sign-on. This value must be specified if the `SAML User ID Type` is Assertion contains Federation ID from the User record. Otherwise, this field can’t be edited.

### FirstName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The user’s first name.

### ForecastEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 6.0
- **Description:** Indicates whether the user is enabled for forecasts (`true`) or not (`false`). Forecast user has access to the forecasts page.
- **Default value:** false

### FullPhotoUrl

- **Type:** url
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 20.0
- **Description:** The URL for the user's profile photo. This field is available even if Chatter is disabled.

The URL is updated every time a photo is uploaded and reflects the most recent photo. If a newer photo is uploaded, the URL returned for an older photo isn’t guaranteed to return a photo. Query this field for the URL of the most recent photo.

### GeocodeAccuracy

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The level of accuracy of a location’s geographical coordinates compared with its physical address. A geocoding service typically provides this value based on the address’s latitude and longitude coordinates.

### HasAccessCoreServiceProtection

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasActivateMultiCurrency

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasActivateSkinnyTables

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasAdvancedDevDiagnostics

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasApexDiagnostics

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasAppRouter

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasCreateAnalyticsMasterApp

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasDeepSeaTokenizerAccess

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasDefenseIntegration

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasDeleteCleanupOrg

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasDevDiagnostics

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasEditApiPermission

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasEditLicenses

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasEditLoginMessages

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasEditOrgStatus

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasEditPartnerIdentifier

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasEditPartnerInfo

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasEditTrialUserRestricted

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasEditUserFields

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasEditUserRestricted

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasEnableDots

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasGridforceOps

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasHeapDumpGenerator

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasHideSetup

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasHttpTracesViewer

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasInspectOm

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasLockUsersAndKillSessions

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasLoginAsUsers

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasMakeBtUsersUber

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasManageAnalyticsBlacktab

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasManageBtUsers

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasManageCoreServiceProtection

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasManageCustomIndexes

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasManageDataExportScheduling

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasManageImportQueue

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasManageOrgDomains

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasManagePackaging

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasManagePerfDiagnostics

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasManagePods

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasManageProvisioning

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasManageSearch

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasManageServiceCloudRealtime

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasManageSites

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasMassUpdateOrgPerms

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasMobileLoginAs

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasMultiNodeDiagnostics

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasOrgMigration

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasOrgSplit

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasOverrideConfiguration

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasOverrideSecuritySettings

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasPremierAdministrator

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasProductManagerRestricted

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasQaDiagnostics

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasRunPhysicalDelete

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasRunSqlInBlackTab

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasSecurityOps

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasSignupInstanceMapping

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasSplunkTokenizerAccess

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasSupportDiagnostics

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasUiDiagnostics

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### HasUserVerifiedEmail

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 63.0
- **Description:** Indicates whether the user's email is verified (`true`) or not (`false`). The default value is `false`.
- **Default value:** false

### HasUserVerifiedPhone

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 63.0
- **Description:** Indicates whether the user's phone number is verified (`true`) or not (`false`). The default value is false.
- **Default value:** false

### HasViewProvisioningResults

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### IndividualId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 42.0
- **Description:** ID of the data privacy record associated with this user. This field is available if Data Protection and Privacy is enabled.

This is a relationship field.
- **Relationship name:** Individual
- **Relationship type:** relationship
- **Refers to:** [Individual](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-individual.html)

### InformalName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the user has access to log in (`true`) or not (`false`). You can modify a User's active status from the user interface or via the API.
- **Default value:** false

### IsExtIndicatorVisible

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 40.0
- **Default value:** false

### IsPartner

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 8.0
- **Description:** Indicates whether the user is a partner who has access to the partner portal (`true`) or not (`false`). This field isn’t available for release 9.0 and later. Instead, use `UserType` with the value `Partner` or `Power Partner`.
- **Default value:** false

### IsPortalEnabled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 16.0
- **Description:** Indicates whether an active, external, user has access to Experience Cloud sites or portals (`true`) or not (`false`).

This field is only available if one of these conditions is true:

- Digital experiences is enabled and you have community or portal user licenses
- Portals are enabled
- **Default value:** false

  **note:** Users with External Identity licenses can access Experience Cloud sites even if the flag is false.

### IsPortalSelfRegistered

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 11.0
- **Description:** Indicates whether the user is a Customer Portal user who self-registered for your organization's Customer Portal (`true`) or not (`false`). This field isn’t available for release 9.0 and earlier.
- **Default value:** false

### IsPrmSuperUser

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 24.0
- **Description:** Available for partner portal users only. Indicates whether the user has super user access in the partner portal (`true`) or not (`false`).
- **Default value:** false

  **note:** This field isn’t automatically enabled. Contact Salesforce to enable this field.

### IsProfilePhotoActive

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 36.0
- **Description:** Indicates whether a user has a profile photo (`true`) or not (`false`).
- **Default value:** false

### IsSystemControlled

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 33.0
- **Default value:** false

### JigsawImportLimitOverride

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 27.0
- **Description:** The Data.com user’s monthly addition limit. The value must be between zero and the organization’s monthly addition limit. Label is **Data.com Monthly Addition Limit**.

### LanguageLocaleKey

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. The user’s language, such as French or Chinese (Traditional). Label is **Language**.

  **note:** In API version 47.0 and later, when using the DescribeSObjectResult API to return PicklistEntry values from this picklist, the `active` value indicates whether the language is in the user’s **Displayed Languages** (`true`) or the user’s **Available Languages** (`false`). All other languages aren’t in the returned `active` value array.

In API version 46.0 and earlier, the PicklistEntry `active` values indicate whether the language is in either the user’s **Displayed Languages** or **Available Languages** lists (`true`) or not in either list (`false`).

### LastDashboardId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** LastDashboard
- **Relationship type:** relationship
- **Refers to:** [Dashboard](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dashboard.html)

### LastLoginDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time when the user last successfully logged in. This value is updated if 60 seconds elapses since the user’s last login.

### LastLoginMessageDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 7.0

### LastName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The user’s last name.

### LastPasswordChangeDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 19.0

### LastPricebookId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** LastPricebook
- **Relationship type:** relationship
- **Refers to:** [Pricebook2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pricebook2.html)

### LastTabSetId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** LastTabSet
- **Relationship type:** relationship
- **Refers to:** TabSet

### Latitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with `Longitude` to specify the geolocation of an address. Acceptable values are numbers between –90 and 90 up to 15 decimal places. For details on geolocation compound fields, see .

### LocaleSidKey

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. This field is a restricted picklist field. The value of the field affects formatting and parsing of values, especially numeric values, in the user interface. It doesn’t affect the API.

The field values are named according to the language, and the country if necessary, using two-letter ISO codes. The set of names is based on the ISO standard. You can also manually set a user’s locale in the user interface, and then use that value for inserting or updating other users via the API.

### Longitude

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Used with `Latitude` to specify the geolocation of an address. Acceptable values are numbers between –180 and 180 up to 15 decimal places. For details on geolocation compound fields, see .

### ManagerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 11.0
- **Description:** The Id of the user who manages this user.

This is a relationship field.
- **Relationship name:** Manager
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### MediumBannerPhotoUrl

- **Type:** url
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 38.0
- **Description:** The URL for the medium-sized user profile banner photo.

### MediumPhotoUrl

- **Type:** url
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 37.0

### MiddleName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The user’s middle name. Maximum size is 40 characters. To enable this field, contact Salesforce Customer Support.

### MobilePhone

- **Type:** phone
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The user’s mobile device number.

### Name

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Concatenation of `FirstName` and `LastName`. Limited to 203 characters, including whitespaces.

### NeedsNewPassword

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Default value:** false

### NumberOfFailedLogins

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 46.0
- **Description:** The number of failed UI login attempts for the user’s account. When the maximum number of failed UI login attempts is reached, the counter resets and the user’s account is locked. If there’s a successful UI login before the maximum number of failed UI login attempts is reached, the counter resets and the user’s account remains unlocked.

### OfflinePdaTrialExpirationDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 6.0

### OfflineTrialExpirationDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 6.0
- **Description:** The date and time when the user’s Connect Offline trial expires.

### OutOfOfficeMessage

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 41.0

### PasswordExpirationDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 63.0
- **Description:** The date and time when the user’s password expires.

### Phone

- **Type:** phone
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The user’s phone number.

### PortalRole

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 12.0
- **Description:** The role of the user in the Customer Portal (either Executive, Manager, User, or PersonAcount).

In API version 15.0 and earlier, if you set this field to null, the system automatically included a portal role. In API version 16.0 and above, when you set this field to null, a portal role is not automatically created. When this field is null and a `ContactId` is provided, the user is assigned to the User role.

The Update property is available in API version 43.0 and later.

The field is available if Customer Portal is enabled OR digital experiences is enabled and Experience Cloud sites have available partner portal, Customer Portal, or High-Volume Portal User licenses.

### PostalCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The user’s postal or ZIP code. Label is **Zip/Postal Code**.

### ProfileId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. ID of the user’s Profile. Use this value to cache metadata based on profile. In earlier releases, this was `RoleId`.

If you change the user’s profile, the user’s license also changes, because every profile belongs to exactly one user license type.

This is a relationship field.
- **Relationship name:** Profile
- **Relationship type:** relationship
- **Refers to:** [Profile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profile.html)

### ProfilePhotoId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 20.0
- **Relationship name:** ProfilePhoto
- **Relationship type:** relationship
- **Refers to:** Photo

### ReceivesAdminInfoEmails

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the user receives email for administrators from Salesforce (`true`) or not (`false`).
- **Default value:** false

### ReceivesInfoEmails

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the user receives informational email from Salesforce (`true`) or not (`false`).
- **Default value:** false

### Salutation

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### SandboxAccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### SenderEmail

- **Type:** email
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 28.0
- **Description:** The email address used as the From address when the user sends emails. This address is the same value shown in Setup on the My Email Settings page.

### SenderName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 28.0
- **Description:** The name used as the email sender when the user sends emails. This name is the same value shown in Setup on the My Email Settings page.

### SfdcAdminUser

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Signature

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 28.0
- **Description:** The signature text added to emails. This text is the same value shown in Setup on the My Email Settings page.

### SmallBannerPhotoUrl

- **Type:** url
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 38.0
- **Description:** The URL for the small user profile banner photo.

### SmallPhotoUrl

- **Type:** url
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 20.0
- **Description:** The URL for a thumbnail of the user's profile photo. This field is available even if Chatter is disabled.

The URL is updated every time a photo is uploaded and reflects the most recent photo. If a newer photo is uploaded, the URL returned for an older photo isn’t guaranteed to return a photo. Query this field for the URL of the most recent photo.

### StartDay

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 63.0
- **Description:** The time of day that the user generally starts working. Used to define the times that display in the user’s calendar.

### State

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The state associated with the User. Up to 80 characters allowed.

### StateCode

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ISO state code associated with the user.

### StayInTouchNote

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 28.0

### StayInTouchSignature

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 28.0

### StayInTouchSubject

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 28.0

### Street

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The street address associated with the User.

### SuAccessExpirationDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 63.0
- **Description:** The expiration date for allowing Salesforce Customer Support to log in as this user with Login As functionality. After this date, the user must grant login access to Salesforce Customer Support again.

### Suffix

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The user’s name suffix. Maximum size is 40 characters. To enable this field, contact Salesforce Customer Support.

### TimeZoneSidKey

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. This field is a restricted picklist field. A User time zone affects the offset used when displaying or entering times in the user interface. But the API doesn’t use a User time zone when querying or setting values.

Values for this field are named using region and key city, according to ISO standards. You can also manually set one User time zone in the user interface, and then use that value for creating or updating other User records via the API.

### Title

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The user’s business title, such as Vice President.

### TrialAccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### UserPermissionsAvantgoUser

- **Type:** boolean

### UserPermissionsCallCenterAutoLogin

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Required if Salesforce CRM Call Center is enabled. Indicates whether the user is enabled to use the auto login feature of the call center (`true`) or not (`false`).

### UserPermissionsChatterAnswersUser

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Indicates whether the portal user is enabled to use the Chatter Answers feature (`true`) or not (`false`). This field defaults to `false` when a Customer Portal user is created from the API.

### UserPermissionsInteractionUser

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Indicates whether the user can run flows or not. Label is **Flow User**.

### UserPermissionsJigsawProspectingUser

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Indicates whether the user is allocated one Data.com user license (`true`) or not (`false`). The Data.com user lets the user add Data.com contact and lead records to Salesforce in supported editions. Label is **Data.com User**.

### UserPermissionsKnowledgeUser

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Indicates whether the user is enabled to use Salesforce Knowledge (`true`) or not (`false`). Label is **Knowledge User**.

### UserPermissionsLiveAgentUser

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Indicates whether the user is enabled to use Chat (`true`) or not (`false`). Label is **Live Agent User**.

### UserPermissionsMarketingUser

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Required. Indicates whether the user is enabled to manage campaigns in the user interface (`true`) or not (`false`). Label is **Marketing User**.

### UserPermissionsMobileUser

- **Type:** boolean

### UserPermissionsOfflineUser

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Required. Indicates whether the user is enabled to use Offline Edition (`true`) or not (`false`). Label is **Offline User**.

### UserPermissionsSFContentUser

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Indicates whether the user is allocated one Salesforce CRM Content User License (`true`) or not (`false`). Label is **Salesforce CRM Content User**. The Salesforce CRM Content User license grants the user access to the Salesforce CRM Content application.

### UserPermissionsSiteforceContributorUser

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Indicates whether the user is allocated one Site.com Contributor feature license (`true`) or not (`false`). Label is **Site.com Contributor User**. The Site.com Contributor feature license grants the user access to the Site.com application. Users with a Contributor license can use Site.com Studio to edit site content only.

### UserPermissionsSiteforcePublisherUser

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Indicates whether the user is allocated one Site.com Publisher feature license (`true`) or not (`false`). Label is **Site.com Publisher User**. The Site.com Publisher feature license grants the user access to the Site.com application. Users with a Publisher license can build and style websites, control the layout and functionality of pages and page elements, and add and edit content.

### UserPermissionsSuperCssUser

- **Type:** boolean

### UserPermissionsSupportUser

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `true`, the user can use the Salesforce console.

### UserPermissionsWirelessUser

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Required if the Wireless permission is enabled. Indicates whether the user is enabled to use Wireless Edition (`true`) or not (`false`). Label is **Wireless User**.

  **note:** As of November 2005, Salesforce Wireless Edition is no longer available for purchase. You can continue to use Wireless Edition through the end of your existing contract term if you are:

- A Professional Edition customer and purchased Wireless Edition before November 7, 2005.
- An Enterprise Edition customer who signed or renewed their Salesforce contract before November 7, 2005.

### UserPermissionsWorkDotComUserFeature

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Indicates whether the WDC feature is enabled for the user (`true`) or not (`false`).

### UserPreferencesAIRelationshipResearchUserConsent

- **Type:** boolean

### UserPreferencesAccessibleMode

- **Type:** boolean

### UserPreferencesAccountHotlistMode

- **Type:** boolean

### UserPreferencesActionLauncherEinsteinGptConsent

- **Type:** boolean

### UserPreferencesActivityRemindersPopup

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `true`, a reminder window automatically opens when an activity reminder is due. Corresponds to the `Trigger alert when reminder comes due` checkbox at the Reminders page in the personal settings in the user interface.

### UserPreferencesAgentGdprConsent

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `true`, indicates that the user has consented that calls may be recorded and transcribed, and such calls, recordings and transcripts may be analyzed for quality or training purposes. When `false`, the user has not given that consent.

### UserPreferencesAllowConversationReminders

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 55.0
- **Description:** When `true`, voice and call reminders are displayed as notification cards in Lightning Experience. Corresponds to the `Show conversation reminders in Lightning Experience` checkbox in the Activity Reminders page in the personal settings in the user interface.

### UserPreferencesAlwaysMqiWhenE2S

- **Type:** boolean

### UserPreferencesApexBlockDismissed

- **Type:** boolean

### UserPreferencesApexPagesDeveloperMode

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `true`, indicates that the user has enabled developer mode for editing Visualforce pages and controllers.

### UserPreferencesApiBlockDismissed

- **Type:** boolean

### UserPreferencesApplySalesTeamsToAccs

- **Type:** boolean

### UserPreferencesApplySalesTeamsToOpps

- **Type:** boolean

### UserPreferencesApproverEmailDigest

- **Type:** boolean

### UserPreferencesAssistiveActionsEnabledInActionLauncher

- **Type:** boolean

### UserPreferencesAttachmentsOnEmailToSalesforce

- **Type:** boolean

### UserPreferencesAutoForwardCall

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `true`, the user receives Dialer calls simultaneously in their browser and on their forwarding number.

### UserPreferencesAutoLogCallAsTask

- **Type:** boolean

### UserPreferencesBRELookupTableWelcomeMat

- **Type:** boolean

### UserPreferencesBrowserNotificationEnabled

- **Type:** boolean

### UserPreferencesCacheDiagnostics

- **Type:** boolean

### UserPreferencesCalendarTaskListMode

- **Type:** boolean

### UserPreferencesCalendarViewMode

- **Type:** boolean

### UserPreferencesCampaignHotlistMode

- **Type:** boolean

### UserPreferencesCaseHotlistMode

- **Type:** boolean

### UserPreferencesChartsColorblindPalette

- **Type:** boolean

### UserPreferencesCollapsibleSidebarPinned

- **Type:** boolean

### UserPreferencesCompleteCSNAddAGroupDescTask

- **Type:** boolean

### UserPreferencesCompleteCSNAddAGroupPhotoTask

- **Type:** boolean

### UserPreferencesCompleteCSNAddAPhotoTask

- **Type:** boolean

### UserPreferencesCompleteCSNAddGroupMembersTask

- **Type:** boolean

### UserPreferencesCompleteCSNAddHashTagTask

- **Type:** boolean

### UserPreferencesCompleteCSNChangeGroupEmailSettingsTask

- **Type:** boolean

### UserPreferencesCompleteCSNDesktopTask

- **Type:** boolean

### UserPreferencesCompleteCSNDownloadOfflineTask

- **Type:** boolean

### UserPreferencesCompleteCSNEnterContactInfoTask

- **Type:** boolean

### UserPreferencesCompleteCSNFileSyncTask

- **Type:** boolean

### UserPreferencesCompleteCSNFollowGroupsTask

- **Type:** boolean

### UserPreferencesCompleteCSNFollowPeopleTask

- **Type:** boolean

### UserPreferencesCompleteCSNFollowRecordsTask

- **Type:** boolean

### UserPreferencesCompleteCSNGetChatterMobileTask

- **Type:** boolean

### UserPreferencesCompleteCSNGroupTasks

- **Type:** boolean

### UserPreferencesCompleteCSNInvitePeopleTask

- **Type:** boolean

### UserPreferencesCompleteCSNPeopleTasks

- **Type:** boolean

### UserPreferencesCompleteCSNProfileTasks

- **Type:** boolean

### UserPreferencesCompleteCSNSalesforce1Task

- **Type:** boolean

### UserPreferencesCompleteCSNShareAFileTask

- **Type:** boolean

### UserPreferencesCompleteCSNShareWhatYouAreWorkingOnTask

- **Type:** boolean

### UserPreferencesCompleteCSNStartAGroupTask

- **Type:** boolean

### UserPreferencesCompleteCSNWatchAVideoTask

- **Type:** boolean

### UserPreferencesCompleteCSNWriteABioTask

- **Type:** boolean

### UserPreferencesCompleteCSNWtdnBox

- **Type:** boolean

### UserPreferencesContactHotlistMode

- **Type:** boolean

### UserPreferencesContentEmailAsAndWhen

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `false`, a user with Salesforce CRM Content subscriptions receives a once-daily email summary if activity occurs on the subscribed content, libraries, tags, or authors. To receive email, the `UserPreferencesContentNoEmail` field must also be `false`.

The default value is `false`.
- **Default value:** false

  **note:** This field is only visible when Salesforce CRM Content is enabled.

### UserPreferencesContentMultiUpload

- **Type:** boolean

### UserPreferencesContentNoEmail

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `false`, a user with Salesforce CRM Content subscriptions receives email notifications if activity occurs on the subscribed content, libraries, tags, or authors. To receive real-time email alerts, set this field to `false` and set the `UserPreferencesContentEmailAsAndWhen` field to `true`.

The default value is `false`.
- **Default value:** false

  **note:** This field is only visible when Salesforce CRM Content is enabled.

### UserPreferencesContractHotlistMode

- **Type:** boolean

### UserPreferencesConversationMiningAIModalConsent

- **Type:** boolean

### UserPreferencesCreateLEXAppsWTShown

- **Type:** boolean

### UserPreferencesDIWIntroStepDoNotShowAgain

- **Type:** boolean

### UserPreferencesDedupeStorageMigrationComplete

- **Type:** boolean

### UserPreferencesDefaultMeetingHoursCreated

- **Type:** boolean

### UserPreferencesDefaultOffArticleTypeEntityPermMsg

- **Type:** boolean

### UserPreferencesDefaultOffEntityPermsMsg

- **Type:** boolean

### UserPreferencesDefaultTaskSendNotification

- **Type:** boolean

### UserPreferencesDisCommentAfterLikeEmail

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 24.0
- **Description:** When `false`, the user automatically receives email every time someone comments on a post that the user liked.

### UserPreferencesDisMentionsCommentEmail

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 24.0
- **Description:** When `false`, the user automatically receives email every time the user is mentioned in comments.

### UserPreferencesDisProfPostCommentEmail

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 24.0
- **Description:** When `false`, the user automatically receives email every time someone comments on posts on the user’s profile.

### UserPreferencesDisableAllFeedsEmail

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 24.0
- **Description:** When `false`, the user automatically receives email for all updates to Chatter feeds, based on the types of feed emails and digests the user has enabled.

### UserPreferencesDisableApproverFeedPosts

- **Type:** boolean

### UserPreferencesDisableAutoSubForFeeds

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Version:** This field is deprecated in API version 25.0 and later.
- **Description:** When `false`, the user automatically subscribes to feeds for any objects that the user creates. Starting with API version 25.0, use `UserPreferencesEnableAutoSubForFeeds` to enable or disable auto-follow for objects a user creates.

### UserPreferencesDisableBookmarkEmail

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 24.0
- **Description:** When `false`, the user automatically receives email every time someone comments on a Chatter feed item after the user has bookmarked it.

### UserPreferencesDisableCertDueEmail

- **Type:** boolean

### UserPreferencesDisableCertInfoEmail

- **Type:** boolean

### UserPreferencesDisableChangeCommentEmail

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 24.0
- **Description:** When `false`, the user automatically receives email every time someone comments on a change the user has made, such as an update to their profile.

### UserPreferencesDisableEQWalkthrough

- **Type:** boolean

### UserPreferencesDisableEndorsementEmail

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `false`, the member automatically receives email every time someone endorses them for a topic.

### UserPreferencesDisableFeedbackEmail

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `false`, the user automatically receives emails related to WDC feedback. The user receives these emails when someone requests or offers feedback, shares feedback with the user, or reminds the user to answer a feedback request.

This field isn’t visible as of API version 54.0.

### UserPreferencesDisableFileShareNotificationsForApi

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 25.0
- **Description:** When `false`, email notifications are sent from the person who shared the file to the users that the file is shared with.

### UserPreferencesDisableFollowersEmail

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 24.0
- **Description:** When `false`, the user automatically receives email every time someone starts following the user in Chatter.

### UserPreferencesDisableGroupCommentEmail

- **Type:** boolean

### UserPreferencesDisableGroupPostEmail

- **Type:** boolean

### UserPreferencesDisableItemFlaggedEmail

- **Type:** boolean

### UserPreferencesDisableLaterCommentEmail

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 24.0
- **Description:** When `false`, the user automatically receives email every time someone comments on a feed item after the user has commented on the feed item.

### UserPreferencesDisableLikeEmail

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 24.0
- **Description:** When `false`, the user automatically receives email every time someone likes their post or comment.

### UserPreferencesDisableMentionsPostEmail

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 24.0
- **Description:** When `false`, the user automatically receives email every time they’re mentioned in posts.

### UserPreferencesDisableMessageEmail

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 24.0
- **Description:** When `false`, the user automatically receives email for Chatter messages sent to the user.

### UserPreferencesDisablePPR

- **Type:** boolean

### UserPreferencesDisablePendingReviewEmail

- **Type:** boolean

### UserPreferencesDisableProfilePostEmail

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 24.0
- **Description:** When `false`, the user automatically receives email every time someone posts to the user’s profile.

### UserPreferencesDisableRewardEmail

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `false`, the user automatically receives emails related to WDC rewards. The user receives these emails when someone gives a reward to the user.

### UserPreferencesDisableSccEmail

- **Type:** boolean

### UserPreferencesDisableSharePostEmail

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 24.0
- **Description:** When `false`, the user automatically receives email every time their post is shared.

### UserPreferencesDisableSocialProfiles

- **Type:** boolean

### UserPreferencesDisableSocialProfilesFB

- **Type:** boolean

### UserPreferencesDisableSocialProfilesLI

- **Type:** boolean

### UserPreferencesDisableSocialProfilesTW

- **Type:** boolean

### UserPreferencesDisableSocialProfilesYT

- **Type:** boolean

### UserPreferencesDisableWorkEmail

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `false`, the user receives emails related to WDC feedback, goals, and coaching. The user must also sign up for individual emails listed on the WDC email settings page. When `true`, the user doesn’t receive any emails related to WDC feedback, goals, or coaching even if they’re signed up for individual emails.

### UserPreferencesDismissPersonalSpaceLegalMessage

- **Type:** boolean

### UserPreferencesDismissRecordChannelsSuggestedObjects

- **Type:** boolean

### UserPreferencesDismissReuseUpdateReminderModal

- **Type:** boolean

### UserPreferencesDomainAuthFailure

- **Type:** boolean

### UserPreferencesEinsteinSearchPreferred

- **Type:** boolean

### UserPreferencesEmailSummarizationGptConsent

- **Type:** boolean

### UserPreferencesEmailTextMode

- **Type:** boolean

### UserPreferencesEmailVerified

- **Type:** boolean

### UserPreferencesEnableAutoSubForFeeds

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 25.0
- **Description:** When `true`, the user automatically subscribes to feeds for any objects that the user creates.

### UserPreferencesEnableDelegApproverFeedPosts

- **Type:** boolean

### UserPreferencesEnableLightningFloatingPublisher

- **Type:** boolean

### UserPreferencesEnableLwrLexPilot

- **Type:** boolean

### UserPreferencesEnableSalesAlertNotifications

- **Type:** boolean

### UserPreferencesEnableVoiceCallRecording

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `true`, voice call recording is enabled for the user.

### UserPreferencesEnableVoiceLocalPresence

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `true`, local numbers are shown when the user calls customers with Sales Dialer.

### UserPreferencesEventRemindersCheckboxDefault

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `true`, a reminder popup is automatically set on the user's events. Corresponds to the `By default, set reminder on Events to...` checkbox on the Reminders page in the user interface. This field is related to UserPreference and customizing activity reminders.

### UserPreferencesExcludeMailAppAttachments

- **Type:** boolean

### UserPreferencesFavoritesShowTopFavorites

- **Type:** boolean

### UserPreferencesFavoritesWTShown

- **Type:** boolean

### UserPreferencesFirstTimeInLightning

- **Type:** boolean

### UserPreferencesFlowBuilderAlwaysCollapseElementMetadata

- **Type:** boolean

### UserPreferencesFlowBuilderAutoGenerateElementDescriptions

- **Type:** boolean

### UserPreferencesFlowBuilderCollapseElementMetadataAfterConfig

- **Type:** boolean

### UserPreferencesFlowBuilderHideElementApiNames

- **Type:** boolean

### UserPreferencesForecastAnythingAggrEnabled

- **Type:** boolean

### UserPreferencesForecastHotlistMode

- **Type:** boolean

### UserPreferencesForecastingHideZeroRows

- **Type:** boolean

### UserPreferencesForecastingShowQuantity

- **Type:** boolean

### UserPreferencesGenAISummarizationUserConsent

- **Type:** boolean

### UserPreferencesGlobalNavBarWTShown

- **Type:** boolean

### UserPreferencesGlobalNavGridMenuWTShown

- **Type:** boolean

### UserPreferencesGoogleTalkCollapsed

- **Type:** boolean

### UserPreferencesHasCelebrationBadge

- **Type:** boolean

### UserPreferencesHasSentDomainAuthDroppedDsn

- **Type:** boolean

### UserPreferencesHasSentDomainAuthWouldDropDsn

- **Type:** boolean

### UserPreferencesHasSentSenderEmailVerificationEmail252

- **Type:** boolean

### UserPreferencesHasSentWarningEmail

- **Type:** boolean

### UserPreferencesHasSentWarningEmail238

- **Type:** boolean

### UserPreferencesHasSentWarningEmail240

- **Type:** boolean

### UserPreferencesHasUpgradedPrefs

- **Type:** boolean

### UserPreferencesHeavyPagePromptEnabled

- **Type:** boolean

### UserPreferencesHideAccountSplash

- **Type:** boolean

### UserPreferencesHideAdvForecastSplash

- **Type:** boolean

### UserPreferencesHideAdvancedCurrencySplash

- **Type:** boolean

### UserPreferencesHideAnalyticSnapshotSplash

- **Type:** boolean

### UserPreferencesHideAnalyticsHomeGuidedTour

- **Type:** boolean

### UserPreferencesHideApexTestGuidedTour

- **Type:** boolean

### UserPreferencesHideAssociationQueueCallout

- **Type:** boolean

### UserPreferencesHideAtMentionsHelpBubble

- **Type:** boolean

### UserPreferencesHideBiggerPhotoCallout

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `true`, users can choose to hide the callout text below the large profile photo.

### UserPreferencesHideBlockchainWelcomeMat

- **Type:** boolean

### UserPreferencesHideBrowseProductRedirectConfirmation

- **Type:** boolean

### UserPreferencesHideBrowserWarning

- **Type:** boolean

### UserPreferencesHideBucketFieldGuide

- **Type:** boolean

### UserPreferencesHideCRUCNotification

- **Type:** boolean

### UserPreferencesHideCSIGuidedTour

- **Type:** boolean

### UserPreferencesHideCSNAddAGroupDescTask

- **Type:** boolean

### UserPreferencesHideCSNAddAGroupPhotoTask

- **Type:** boolean

### UserPreferencesHideCSNAddAPhotoTask

- **Type:** boolean

### UserPreferencesHideCSNAddGroupMembersTask

- **Type:** boolean

### UserPreferencesHideCSNAddHashTagTask

- **Type:** boolean

### UserPreferencesHideCSNChangeGroupEmailSettingsTask

- **Type:** boolean

### UserPreferencesHideCSNDesktopTask

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 26.0
- **Description:** When `true`, the Chatter recommendations panel never displays the recommendation to install Chatter Desktop.

### UserPreferencesHideCSNDownloadOfflineTask

- **Type:** boolean

### UserPreferencesHideCSNEnterContactInfoTask

- **Type:** boolean

### UserPreferencesHideCSNFileSyncTask

- **Type:** boolean

### UserPreferencesHideCSNFollowGroupsTask

- **Type:** boolean

### UserPreferencesHideCSNFollowPeopleTask

- **Type:** boolean

### UserPreferencesHideCSNFollowRecordsTask

- **Type:** boolean

### UserPreferencesHideCSNGetChatterMobileTask

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 26.0
- **Description:** When `true`, the Chatter recommendations panel never displays the recommendation to install Chatter Mobile.

### UserPreferencesHideCSNGroupTasks

- **Type:** boolean

### UserPreferencesHideCSNInvitePeopleTask

- **Type:** boolean

### UserPreferencesHideCSNPeopleTasks

- **Type:** boolean

### UserPreferencesHideCSNProfileTasks

- **Type:** boolean

### UserPreferencesHideCSNSalesforce1Task

- **Type:** boolean

### UserPreferencesHideCSNShareAFileTask

- **Type:** boolean

### UserPreferencesHideCSNShareWhatYouAreWorkingOnTask

- **Type:** boolean

### UserPreferencesHideCSNStartAGroupTask

- **Type:** boolean

### UserPreferencesHideCSNWatchAVideoTask

- **Type:** boolean

### UserPreferencesHideCSNWriteABioTask

- **Type:** boolean

### UserPreferencesHideCSNWtdnBox

- **Type:** boolean

### UserPreferencesHideCampaignSplash

- **Type:** boolean

### UserPreferencesHideCaseSplash

- **Type:** boolean

### UserPreferencesHideChangeMgmtSplash

- **Type:** boolean

### UserPreferencesHideChatterOnboardingSplash

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `true`, the initial Chatter onboarding prompts don’t appear.

### UserPreferencesHideComponentSplash

- **Type:** boolean

### UserPreferencesHideConsoleSplash

- **Type:** boolean

### UserPreferencesHideContactSplash

- **Type:** boolean

### UserPreferencesHideContractSplash

- **Type:** boolean

### UserPreferencesHideCtiSplash

- **Type:** boolean

### UserPreferencesHideCustomFkSplash

- **Type:** boolean

### UserPreferencesHideCustomReportTypeSplash

- **Type:** boolean

### UserPreferencesHideDashboardBuilderGuidedTour

- **Type:** boolean

### UserPreferencesHideDashboardSplash

- **Type:** boolean

### UserPreferencesHideDataCategorySplash

- **Type:** boolean

### UserPreferencesHideDataImporterIntroMsg

- **Type:** boolean

### UserPreferencesHideDealViewGuidedTour

- **Type:** boolean

### UserPreferencesHideDedupeMatchResultCallout

- **Type:** boolean

### UserPreferencesHideDirectMessagesCallout

- **Type:** boolean

### UserPreferencesHideDocumentSplash

- **Type:** boolean

### UserPreferencesHideEditorGuidedTour

- **Type:** boolean

### UserPreferencesHideEmailTemplateSplash

- **Type:** boolean

### UserPreferencesHideEmailToCaseSplash

- **Type:** boolean

### UserPreferencesHideEmailVerificationAlert

- **Type:** boolean

### UserPreferencesHideEmbeddedComponentsFeatureCallout

- **Type:** boolean

### UserPreferencesHideEndUserOnboardingAssistantModal

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Reserved for future use.

### UserPreferencesHideEnhancedProfileHelpBubble

- **Type:** boolean

### UserPreferencesHideEntitlementManagementSplash

- **Type:** boolean

### UserPreferencesHideEntityFeedOnDetailPages

- **Type:** boolean

### UserPreferencesHideEnvironmentHubLightbox

- **Type:** boolean

### UserPreferencesHideEventCalendar

- **Type:** boolean

### UserPreferencesHideFLSNotification

- **Type:** boolean

### UserPreferencesHideFeedToggleGuidedTour

- **Type:** boolean

### UserPreferencesHideFewmetGuidedTour

- **Type:** boolean

### UserPreferencesHideFilePageGuidedTour

- **Type:** boolean

### UserPreferencesHideFileSyncBannerMsg

- **Type:** boolean

### UserPreferencesHideFileSyncMobileDownloadDialog

- **Type:** boolean

### UserPreferencesHideFileSyncOnboardingCallout

- **Type:** boolean

### UserPreferencesHideFlowTypeChangeConfirmationModal

- **Type:** boolean

### UserPreferencesHideFollowV2Message

- **Type:** boolean

### UserPreferencesHideForcecomGettingStarted

- **Type:** boolean

### UserPreferencesHideForcecomNewFeatures

- **Type:** boolean

### UserPreferencesHideForecastSplash

- **Type:** boolean

### UserPreferencesHideForecastingGuidedTour

- **Type:** boolean

### UserPreferencesHideForecastingQuotaColumn

- **Type:** boolean

### UserPreferencesHideGettingStartedHelp

- **Type:** boolean

### UserPreferencesHideGoogleSplash

- **Type:** boolean

### UserPreferencesHideGroupAllowsGuestsMsg

- **Type:** boolean

### UserPreferencesHideGroupAllowsGuestsMsgOnMemberWidget

- **Type:** boolean

### UserPreferencesHideGroupTabDeprecationMsg

- **Type:** boolean

### UserPreferencesHideHelpSplash

- **Type:** boolean

### UserPreferencesHideIDEGuidedTour

- **Type:** boolean

### UserPreferencesHideInlineEditSplash

- **Type:** boolean

### UserPreferencesHideInlineSchedulingSplash

- **Type:** boolean

### UserPreferencesHideInvoicesRedirectConfirmation

- **Type:** boolean

### UserPreferencesHideKnowledgeFirstTimeSetupMsg

- **Type:** boolean

### UserPreferencesHideLLPromoOnLogin

- **Type:** boolean

### UserPreferencesHideLeadSplash

- **Type:** boolean

### UserPreferencesHideLearningPathModal

- **Type:** boolean

### UserPreferencesHideLegacyRetirementModal

- **Type:** boolean

### UserPreferencesHideLightningMigrationModal

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Reserved for future use.

### UserPreferencesHideLiveAgentFirstTimeSetupMsg

- **Type:** boolean

### UserPreferencesHideMSPPopup

- **Type:** boolean

### UserPreferencesHideMailAppEAPUserGuidance

- **Type:** boolean

### UserPreferencesHideMailAppWelcomeMat

- **Type:** boolean

### UserPreferencesHideManagedEcaMobilePubModal

- **Type:** boolean

### UserPreferencesHideManyWhoGuidedTour

- **Type:** boolean

### UserPreferencesHideManyWhoInlineEditTip

- **Type:** boolean

### UserPreferencesHideMobileSplash

- **Type:** boolean

### UserPreferencesHideNewCsnSplash

- **Type:** boolean

### UserPreferencesHideNewPLESplash

- **Type:** boolean

### UserPreferencesHideNewPLEWarnIE6

- **Type:** boolean

### UserPreferencesHideNewsFeed

- **Type:** boolean

### UserPreferencesHideNowAllowGuestsMsg

- **Type:** boolean

### UserPreferencesHideOfflineMACSplash

- **Type:** boolean

### UserPreferencesHideOnlineSalesAppTabVisibilityRequirementsModal

- **Type:** boolean

### UserPreferencesHideOnlineSalesAppWelcomeMat

- **Type:** boolean

### UserPreferencesHideOpportunitySplash

- **Type:** boolean

### UserPreferencesHideOtherInfluenceGetStarted

- **Type:** boolean

### UserPreferencesHideOverrideSharingMessage

- **Type:** boolean

### UserPreferencesHidePasskeyPromoOnLogin

- **Type:** boolean

### UserPreferencesHidePeopleTabDeprecationMsg

- **Type:** boolean

### UserPreferencesHidePhoneVerificationOnLogin

- **Type:** boolean

### UserPreferencesHidePortalSplash

- **Type:** boolean

### UserPreferencesHideProductSplash

- **Type:** boolean

### UserPreferencesHideProfileElvVideo

- **Type:** boolean

### UserPreferencesHideProfileILEWarn

- **Type:** boolean

### UserPreferencesHideQTEBanner

- **Type:** boolean

### UserPreferencesHideQueryToolGuidedTour

- **Type:** boolean

### UserPreferencesHideQuickTextFirstTimeSetupMsg

- **Type:** boolean

### UserPreferencesHideRPPWarning

- **Type:** boolean

### UserPreferencesHideRemoteConnectInstruction

- **Type:** boolean

### UserPreferencesHideReportBuilderGuidedTour

- **Type:** boolean

### UserPreferencesHideReportSplash

- **Type:** boolean

### UserPreferencesHideRoleConversionWizardSplash

- **Type:** boolean

### UserPreferencesHideS1Banner

- **Type:** boolean

### UserPreferencesHideS1BrowserUI

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 29.0
- **Description:** Controls the interface that the user sees when logging in to Salesforce from a supported mobile browser. If `false`, the user is automatically redirected to the Salesforce mobile web. If `true`, the user sees the full Salesforce site. The default value is `false`. Label is **Salesforce User**.

### UserPreferencesHideSchedulingGuidedTour

- **Type:** boolean

### UserPreferencesHideSecondChatterOnboardingSplash

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `true`, the secondary Chatter onboarding prompts don’t appear.

### UserPreferencesHideSelfInfluenceGetStarted

- **Type:** boolean

### UserPreferencesHideSetupBrandSplash

- **Type:** boolean

### UserPreferencesHideSetupProfileHeaderTour

- **Type:** boolean

### UserPreferencesHideSetupProfileObjectsAndTabsTour

- **Type:** boolean

### UserPreferencesHideSetupV2GuidedTour

- **Type:** boolean

### UserPreferencesHideSetupV2WelcomeMessage

- **Type:** boolean

### UserPreferencesHideSfxWelcomeMat

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Controls whether a user sees the Lightning Experience new user message. That message welcomes users to the new interface and provides step-by-step instructions that describe how to return to Salesforce Classic.

### UserPreferencesHideSharingSplash

- **Type:** boolean

### UserPreferencesHideSmartSearchCallOut

- **Type:** boolean

### UserPreferencesHideSocialAccountsAndContactsGuidedTour

- **Type:** boolean

### UserPreferencesHideSolutionSplash

- **Type:** boolean

### UserPreferencesHideStatementsRedirectConfirmation

- **Type:** boolean

### UserPreferencesHideTaskListViewsPopover

- **Type:** boolean

### UserPreferencesHideTestConsoleGuidedTour

- **Type:** boolean

### UserPreferencesHideTrialsCelebration

- **Type:** boolean

### UserPreferencesHideTrialsWelcomeMat

- **Type:** boolean

### UserPreferencesHideUnifiedSearchGuidedTour

- **Type:** boolean

### UserPreferencesHideUserLayoutStdFieldInfo

- **Type:** boolean

### UserPreferencesHideUserRoleSplash

- **Type:** boolean

### UserPreferencesHideWhatAreGuestsMsg

- **Type:** boolean

### UserPreferencesHideWhatRecommenderForActivityQueues

- **Type:** boolean

### UserPreferencesHideWheredRelsGo

- **Type:** boolean

### UserPreferencesHideWorkflowSplash

- **Type:** boolean

### UserPreferencesHomeUserProfileViewCollapsed

- **Type:** boolean

### UserPreferencesHubSpotImportTOS

- **Type:** boolean

### UserPreferencesIncomingCallScreenPopOption

- **Type:** boolean

### UserPreferencesIsCommereFeedbackSubmitted

- **Type:** boolean

### UserPreferencesJigsawListUser

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 27.0
- **Description:** When `true`, the user is a Data.com List user so shares record additions from a pool. UserPermissionsJigsawProspectingUser must also be set to `true`. Label is **Data.com List User**.

### UserPreferencesLeadHotlistMode

- **Type:** boolean

### UserPreferencesLightningConsolePreferred

- **Type:** boolean

### UserPreferencesLightningExperiencePreferred

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 35.0
- **Description:** When `true`, redirects the user to the Lightning Experience interface. Label is **Switch to Lightning Experience**.

### UserPreferencesLightningLoginEnrolled

- **Type:** boolean

### UserPreferencesLiveAgentMiawSetupDeflection

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 59.0
- **Description:** When `true`, disables the pop-up to deflect users on Chat setup nodes to the Messaging setup. The default value is `false`.

### UserPreferencesLogInToSetup

- **Type:** boolean

### UserPreferencesLteAutoPopup1Seen

- **Type:** boolean

### UserPreferencesLteAutoPopup2Seen

- **Type:** boolean

### UserPreferencesLteAutoPopup3Seen

- **Type:** boolean

### UserPreferencesLteAutoPopup4Seen

- **Type:** boolean

### UserPreferencesLteAutoPopup5Seen

- **Type:** boolean

### UserPreferencesLteLexWelcomeMatPopupSeen

- **Type:** boolean

### UserPreferencesLteTransitionCompleted

- **Type:** boolean

### UserPreferencesLtngPromoReserved06UserPref

- **Type:** boolean

### UserPreferencesLtngPromoReserved07UserPref

- **Type:** boolean

### UserPreferencesLtngPromoReserved08UserPref

- **Type:** boolean

### UserPreferencesLtngPromoReserved09UserPref

- **Type:** boolean

### UserPreferencesLtngPromoReserved10UserPref

- **Type:** boolean

### UserPreferencesLtngPromoReserved11UserPref

- **Type:** boolean

### UserPreferencesLtngPromoReserved12UserPref

- **Type:** boolean

### UserPreferencesLtngPromoReserved13UserPref

- **Type:** boolean

### UserPreferencesLtngPromoReserved14UserPref

- **Type:** boolean

### UserPreferencesLtngPromoReserved15UserPref

- **Type:** boolean

### UserPreferencesLtngPromoReserved16UserPref

- **Type:** boolean

### UserPreferencesLtngPromoReserved17UserPref

- **Type:** boolean

### UserPreferencesLtngPromoReserved18UserPref

- **Type:** boolean

### UserPreferencesLtngPromoReserved19UserPref

- **Type:** boolean

### UserPreferencesLtngPromoReserved20UserPref

- **Type:** boolean

### UserPreferencesMyS1WelcomeSplashShown

- **Type:** boolean

### UserPreferencesNativeEmailClient

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 47.0
- **Description:** Use this field to set a default email preference for the user’s native email client. The default value is `false`, corresponding to the Salesforce docked email composer.

### UserPreferencesNewLightningReportRunPageEnabled

- **Type:** boolean

### UserPreferencesNoEmailToSalesforceResponse

- **Type:** boolean

### UserPreferencesNoMRU

- **Type:** boolean

### UserPreferencesOfflineBriefcaseType

- **Type:** boolean

### UserPreferencesOnboardingSurveyCompleted

- **Type:** boolean

### UserPreferencesOpportunityHotlistMode

- **Type:** boolean

### UserPreferencesOptOutOfTouch

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Version:** This field is deprecated in API version 29.0.
- **Description:** When `false`, the user automatically accesses the Salesforce Touch app when logging in to Salesforce from an iPad. If `true`, automatic access to the Salesforce Touch app is turned off and the user’s iPad is directed to the full Salesforce site instead. The default value is `false`.

  **note:** Salesforce Touch must be enabled before this field is visible.

### UserPreferencesOrderHotlistMode

- **Type:** boolean

### UserPreferencesOutboundBridge

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `true`, outbound calls are made through the user’s phone.

### UserPreferencesOverrideDefaultPageContext

- **Type:** boolean

### UserPreferencesOverrideTaskSendNotification

- **Type:** boolean

### UserPreferencesPartnerNetworkConnectionHotlistMode

- **Type:** boolean

### UserPreferencesPathAssistantCollapsed

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 35.0
- **Description:** When `true`, Sales Path appears collapsed or hidden to the user.

### UserPreferencesPhoneEligibleForVerification

- **Type:** boolean

### UserPreferencesPhoneNumberVerified

- **Type:** boolean

### UserPreferencesPipelineViewHideHelpPopover

- **Type:** boolean

### UserPreferencesPortalRolesBlockDismissed

- **Type:** boolean

### UserPreferencesPreviewCustomTheme

- **Type:** boolean

### UserPreferencesPreviewLightning

- **Type:** boolean

### UserPreferencesProductHotlistMode

- **Type:** boolean

### UserPreferencesPromptAuthoringMode

- **Type:** boolean

### UserPreferencesReadReceiptLastToggleValue

- **Type:** boolean

### UserPreferencesReceiveNoNotificationsAsApprover

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Controls email notifications from the approval process for *approvers*.

- If `true`, emails are *disabled*.
- If `false`, emails are *enabled*.

The default value is `false`.

  **note:** The `Receive Approval Request Emails ` setting in the UI controls this field and the `UserPreferencesReceiveNotificationsAsDelegatedApprover` field.

- Setting: **If I’m an approver or delegated approver**
  Result:
  - UserPreferencesReceiveNoNotificationsAsApprover = false
  - UserPreferencesReceiveNotificationsAsDelegatedApprover = true
- Setting: **Only if I’m an approver**
  Result:
  - UserPreferencesReceiveNoNotificationsAsApprover = false
  - UserPreferencesReceiveNotificationsAsDelegatedApprover = false
- Setting: **Only if I’m a delegated approver**
  Result:
  - UserPreferencesReceiveNoNotificationsAsApprover = true
  - UserPreferencesReceiveNotificationsAsDelegatedApprover = true
- Setting: **Never**
  Result:
  - UserPreferencesReceiveNoNotificationsAsApprover = true
  - UserPreferencesReceiveNotificationsAsDelegatedApprover = false

### UserPreferencesReceiveNotificationsAsDelegatedApprover

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Controls email notifications from the approval process for *delegated approvers*.

- If `true`, emails are *enabled*.
- If `false`, emails are *disabled*.

The default value is `false`.
- **Default value:** false

  **note:** The `Receive Approval Request Emails ` setting in the UI controls this field and the `UserPreferencesReceiveNoNotificationsAsApprover` field.

- Setting: **If I’m an approver or delegated approver**
  Result:
  - UserPreferencesReceiveNoNotificationsAsApprover = false
  - UserPreferencesReceiveNotificationsAsDelegatedApprover = true
- Setting: **Only if I’m an approver**
  Result:
  - UserPreferencesReceiveNoNotificationsAsApprover = false
  - UserPreferencesReceiveNotificationsAsDelegatedApprover = false
- Setting: **Only if I’m a delegated approver**
  Result:
  - UserPreferencesReceiveNoNotificationsAsApprover = true
  - UserPreferencesReceiveNotificationsAsDelegatedApprover = true
- Setting: **Never**
  Result:
  - UserPreferencesReceiveNoNotificationsAsApprover = true
  - UserPreferencesReceiveNotificationsAsDelegatedApprover = false

### UserPreferencesRecordHomeReservedWTShown

- **Type:** boolean

### UserPreferencesRecordHomeSectionCollapseWTShown

- **Type:** boolean

### UserPreferencesRedirectToLightning

- **Type:** boolean

### UserPreferencesReminderSortByDueDate

- **Type:** boolean

### UserPreferencesReminderSoundOff

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `true`, a sound automatically plays when an activity reminder is due. Corresponds to the `Play a reminder sound ` checkbox on the Reminders page in the user interface.

### UserPreferencesReportHotlistMode

- **Type:** boolean

### UserPreferencesReportOverviewShowRecent

- **Type:** boolean

### UserPreferencesReverseOpenActivitiesView

- **Type:** boolean

### UserPreferencesRoleViewMode

- **Type:** boolean

### UserPreferencesSRHOverrideActivities

- **Type:** boolean

### UserPreferencesSalesEssentialsSetupAssistantCompleted

- **Type:** boolean

### UserPreferencesSchemaBlockDismissed

- **Type:** boolean

### UserPreferencesSearchBarExperience

- **Type:** boolean

### UserPreferencesSendApexWarningEmails

- **Type:** boolean

### UserPreferencesSendEmailUsingExternalService

- **Type:** boolean

### UserPreferencesSendListEmailThroughExternalService

- **Type:** boolean

### UserPreferencesSendViaInternalEmailService

- **Type:** boolean

### UserPreferencesSenderEmailVerified

- **Type:** boolean

### UserPreferencesSetupAssistantUserPref1

- **Type:** boolean

### UserPreferencesShowAdvancedFormulaEditor

- **Type:** boolean

### UserPreferencesShowChatterTab178GuidedTour

- **Type:** boolean

### UserPreferencesShowCityToExternalUsers

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 26.0
- **Description:** Indicates the visibility of the city field in the user’s contact information. City is visible only to internal members of the user’s organization when:

- This field is `false`. When `false`, this field returns the value `#N/A`.

City is visible to external members in an Experience Cloud site when:

- This field is `true`, or
- This field is `false` but `UserPreferencesShowCityToGuestUsers` is `true`, which overrides this field’s value.

External users are users with Community, Customer Portal, or partner portal licenses.

The default value is `false`.

### UserPreferencesShowCityToGuestUsers

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 28.0
- **Description:** Indicates the visibility of the city field in the user’s contact information. When `true`, city is visible to guest users. Guest users can access public Site.com and Salesforce sites, and public pages in Experience Cloud sites, via the Guest User license associated with each site. When `false`, this field returns the value `#N/A`.

When `true`, this field overrides the value `false` in `UserPreferencesShowCityToExternalUsers`, making the user’s city visible to external members.

The default value is `false`.

### UserPreferencesShowCountryToExternalUsers

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 26.0
- **Description:** Indicates the visibility of the country field in the user’s contact information. Country is visible only to internal members of the user’s organization when:

- This field is `false`. When `false`, this field returns the value `#N/A`.

Country is visible to external members in an Experience Cloud site when:

- This field is `true`, or
- This field is `false` but `UserPreferencesShowCountryToGuestUsers` is `true`, which overrides this field’s value.

External users are users with Community, Customer Portal, or partner portal licenses.

The default value is `false`.

### UserPreferencesShowCountryToGuestUsers

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 28.0
- **Description:** Indicates the visibility of the country field in the user’s contact information. When `true`, country is visible to guest users. Guest users can access public Site.com and Salesforce sites, and public pages in Experience Cloud sites, via the Guest User license associated with each site. When `false`, this field returns the value `#N/A`.

When `true`, this field overrides the value `false` in `UserPreferencesShowCountryToExternalUsers`, making the user’s country visible to external members.

The default value is `false`.

### UserPreferencesShowDealView

- **Type:** boolean

### UserPreferencesShowDevContextMenu

- **Type:** boolean

### UserPreferencesShowEasyMarketingHome

- **Type:** boolean

### UserPreferencesShowEasySalesHome

- **Type:** boolean

### UserPreferencesShowEasyServiceHome

- **Type:** boolean

### UserPreferencesShowEmailToExternalUsers

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 26.0
- **Description:** Indicates the visibility of the email address field in the user’s contact information. Email address is visible only to internal members of the user’s organization when this field is `false`. Email address is visible to external members in an Experience Cloud site when this field is `true`. External users are users with Community, Customer Portal, or partner portal licenses.

When `false`, this field returns the value `#N/A`. The default value is `false`.

### UserPreferencesShowEmailToGuestUsers

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 34.0
- **Description:** Indicates the visibility of the email address field in the user’s contact information. When `true`, the email address is visible to guest users. Guest users can access public Site.com and Salesforce sites, and public pages in Experience Cloud sites, via the Guest User license associated with each site.

When `true`, this field overrides the value ​`false` in `UserPreferencesShowEmailToExternalUsers`, making the user’s email address visible to guests.

When `false`, this field returns the value `#N/A`. The default value is `false`.

### UserPreferencesShowFaxToExternalUsers

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 26.0
- **Description:** Indicates the visibility of the fax number field in the user’s contact information. Fax number is visible only to internal members of the user’s organization when this field is `false`. Fax number is visible to external members in an Experience Cloud site when this field is `true`. External users are users with Community, Customer Portal, or partner portal licenses.

When `false`, this field returns the value `#N/A`. The default value is `false`.

### UserPreferencesShowFaxToGuestUsers

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 34.0
- **Description:** Indicates the visibility of the fax number field in the user’s contact information. When `true`, the fax number field is visible to guest users. Guest users can access public Site.com and Salesforce sites, and public pages in Experience Cloud sites, via the Guest User license associated with each site.

When `true`, this field overrides the value ​`false` in `UserPreferencesShowFaxToExternalUsers`, making the user’s fax number visible to guests.

When `false`, this field returns the value `#N/A`. The default value is `false`.

### UserPreferencesShowForecastingChangeSignals

- **Type:** boolean

### UserPreferencesShowForecastingQuotaAttainment

- **Type:** boolean

### UserPreferencesShowForecastingRoundedAmounts

- **Type:** boolean

### UserPreferencesShowManagerToExternalUsers

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 26.0
- **Description:** Indicates the visibility of the manager field in the user’s contact information. Manager is visible only to internal members of the user’s organization when this field is `false`. Manager is visible to external members in an Experience Cloud site when this field is `true`. External users are users with Community, Customer Portal, or partner portal licenses.

When `false`, this field returns the value `#N/A`. The default value is `false`.

### UserPreferencesShowManagerToGuestUsers

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 34.0
- **Description:** Indicates the visibility of the manager field in the user’s contact information. When `true`, the manager field is visible to guest users. Guest users can access public Site.com and Salesforce sites, and public pages in Experience Cloud sites, via the Guest User license associated with each site.

When `true`, this field overrides the value ​`false` in `UserPreferencesShowManagerToExternalUsers`, making the user’s manager visible to guests.

When `false`, this field returns the value `#N/A`. The default value is `false`.

### UserPreferencesShowMobilePhoneToExternalUsers

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 26.0
- **Description:** Indicates the visibility of the mobile device number field in the user’s contact information. The number is visible only to internal members of the user’s organization when this field is `false`. The number is visible to external members in an Experience Cloud site when this field is `true`. External users are users with Community, Customer Portal, or partner portal licenses.

When `false`, this field returns the value `#N/A`. The default value is `false`.

### UserPreferencesShowMobilePhoneToGuestUsers

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 34.0
- **Description:** Indicates the visibility of the mobile phone field in the user’s contact information. When `true`, the mobile phone field is visible to guest users. Guest users can access public Site.com and Salesforce sites, and public pages in Experience Cloud sites, via the Guest User license associated with each site.

When `true`, this field overrides the value ​`false` in `UserPreferencesShowMobilePhoneToExternalUsers`, making the user’s mobile phone visible to guests.

When `false`, this field returns the value `#N/A`. The default value is `false`.

### UserPreferencesShowOneClickSetupPanelDefaultOn

- **Type:** boolean

### UserPreferencesShowPicklistEditSplash

- **Type:** boolean

### UserPreferencesShowPostalCodeToExternalUsers

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 26.0
- **Description:** Indicates the visibility of the postal or ZIP code field in the user’s contact information. Postal code is visible only to internal members of the user’s organization when:

- This field is `false`. When `false`, this field returns the value `#N/A`.

Postal code is visible to external members in an Experience Cloud site when:

- This field is `true`, or
- This field is `false` but `UserPreferencesShowPostalCodeToGuestUsers` is `true`, which overrides this field’s value.

External users are users with Community, Customer Portal, or partner portal licenses.

The default value is `false`.

### UserPreferencesShowPostalCodeToGuestUsers

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 28.0
- **Description:** Indicates the visibility of the postal or ZIP code field in the user’s contact information. When `true`, postal code is visible to guest users. Guest users can access public Site.com and Salesforce sites, and public pages in Experience Cloud sites, via the Guest User license associated with each site. When `false`, this field returns the value `#N/A`.

When `true`, this field overrides the value ​`false` in `UserPreferencesShowPostalCodeToExternalUsers`, making the user’s postal code visible to external members.

The default value is `false`.

### UserPreferencesShowProfilePicToGuestUsers

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 28.0
- **Description:** Indicates the visibility of the user’s profile photo. When `true`, the photo is visible to guest users in an Experience Cloud site. Guest users can access public Site.com and Salesforce sites, and public pages in Experience Cloud sites, via the Guest User license associated with each site.

When `false`, this field returns the stock photo. The default value is `false`.

### UserPreferencesShowQuickCreateGuidedTour

- **Type:** boolean

### UserPreferencesShowSocialAccountsAndContacts172

- **Type:** boolean

### UserPreferencesShowStateToExternalUsers

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 26.0
- **Description:** Indicates the visibility of the state field in the user’s contact information. State is visible only to internal members of the user’s organization when:

- This field is `false`. When `false`, this field returns the value `#N/A`.

State is visible to external members in an Experience Cloud site when:

- This field is `true`, or
- This field is `false` but `UserPreferencesShowStateToGuestUsers` is `true`, which overrides this field’s value.

External users are users with Community, Customer Portal, or partner portal licenses.

When `false`, this field returns the value `#N/A`. The default value is `false`.

### UserPreferencesShowStateToGuestUsers

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 28.0
- **Description:** Indicates the visibility of the state field in the user’s contact information. When `true`, state is visible to guest users. Guest users can access public Site.com and Salesforce sites, and public pages in Experience Cloud sites, via the Guest User license associated with each site. When `false`, this field returns the value `#N/A`.

When `true`, this field overrides the value `false` in UserPreferencesShowStateToExternalUsers, making the user’s state visible to external members.

The default value is `false`.

### UserPreferencesShowStreetAddressToExternalUsers

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 26.0
- **Description:** Indicates the visibility of the street address field in the user’s contact information. The address is visible only to internal members of the user’s organization when this field is `false`. The address is visible to external members in an Experience Cloud site when this field is `true`. External users are users with Community, Customer Portal, or partner portal licenses.

When `false`, this field returns the value `#N/A`. The default value is `false`.

### UserPreferencesShowStreetAddressToGuestUsers

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 34.0
- **Description:** Indicates the visibility of the street address field in the user’s contact information. When `true`, the street address field is visible to guest users. Guest users can access public Site.com and Salesforce sites, and public pages in Experience Cloud sites, via the Guest User license associated with each site.

When `true`, this field overrides the value ​`false` in `UserPreferencesShowStreetAddressToExternalUsers`, making the user’s street address visible to guests.

When `false`, this field returns the value `#N/A`. The default value is `false`.

### UserPreferencesShowTerritoryTimeZoneShifts

- **Type:** boolean

### UserPreferencesShowTitleToExternalUsers

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 26.0
- **Description:** Indicates the visibility of the business title field in the user’s contact information. Title is visible only to internal members of the user’s organization when:

- This field is `false`. When `false`, this field returns the value `#N/A`.

Title is visible to external members in an Experience Cloud site when:

- This field is `true`, or
- This field is `false` but `UserPreferencesShowTitleToGuestUsers` is `true`, which overrides this field’s value.

External users are users with Community, Customer Portal, or partner portal licenses.

The default value is `true`.

### UserPreferencesShowTitleToGuestUsers

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 28.0
- **Description:** Indicates the visibility of the business title field in the user’s contact information. When `true`, title is visible to guest users. Guest users can access public Site.com and Salesforce sites, and public pages in Experience Cloud sites, via the Guest User license associated with each site. When `false`, this field returns the value `#N/A`.

When `true`, this field overrides the value `false` in UserPreferencesShowTitleToExternalUsers, making the user’s title visible to external members.

The default value is `false`.

### UserPreferencesShowViewstate

- **Type:** boolean

### UserPreferencesShowWeekendsOnCalendars

- **Type:** boolean

### UserPreferencesShowWorkPhoneToExternalUsers

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 26.0
- **Description:** Indicates the visibility of the work phone number field in the user’s contact information. The number is visible only to internal members of the user’s organization when this field is `false`. The number is visible to external members in an Experience Cloud site when this field is `true`. External users are users with Community, Customer Portal, or partner portal licenses.

When `false`, this field returns the value `#N/A`. The default value is `false`.

### UserPreferencesShowWorkPhoneToGuestUsers

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 34.0
- **Description:** Indicates the visibility of the work phone field in the user’s contact information. When `true`, the work phone field is visible to guest users. Guest users can access public Site.com and Salesforce sites, and public pages in Experience Cloud sites, via the Guest User license associated with each site.

When `true`, this field overrides the value ​`false` in `UserPreferencesShowWorkPhoneToExternalUsers`, making the user’s work phone visible to guests.

When `false`, this field returns the value `#N/A`. The default value is `false`.

### UserPreferencesSimpleAuthSignupInformation

- **Type:** boolean

### UserPreferencesSkipAnypointLandingPage

- **Type:** boolean

### UserPreferencesSolutionCategoryViewHorizontal

- **Type:** boolean

### UserPreferencesSolutionHotlistMode

- **Type:** boolean

### UserPreferencesSortFeedByComment

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** Specifies the data value used in sorting a user’s feed. When `true`, the feed is sorted by most recent comment activity. When `false`, the feed is sorted by post date.

### UserPreferencesSuggestedScopeDone

- **Type:** boolean

### UserPreferencesSuppressEventSFXReminders

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `true`, event reminders don’t appear. Corresponds to the **Show event reminders in Lightning Experience** checkbox on the Activity Reminders page in the user interface. This field is related to UserPreference and customizing activity reminders.

### UserPreferencesSuppressTaskSFXReminders

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `true`, task reminders don’t appear. Corresponds to the **Show task reminders in Lightning Experience**. checkbox on the Activity Reminders page in the user interface. This field is related to UserPreference and customizing activity reminders.

### UserPreferencesTaskRemindersCheckboxDefault

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `true`, a reminder popup is automatically set on the user's tasks. Corresponds to the `By default, set reminder on Tasks to...` checkbox on the Reminders page in the user interface. This field is related to UserPreference and customizing activity reminders.

### UserPreferencesTeSyncAllContacts

- **Type:** boolean

### UserPreferencesTodayGettingStarted

- **Type:** boolean

### UserPreferencesTrailheadBadgeCreated

- **Type:** boolean

### UserPreferencesUiBlockDismissed

- **Type:** boolean

### UserPreferencesUiTierPrefDisabled

- **Type:** boolean

### UserPreferencesUseApexCSI

- **Type:** boolean

### UserPreferencesUseSalesforceMailerForLexEmail

- **Type:** boolean

### UserPreferencesUserAgreedToAutofillGenAiModal

- **Type:** boolean

### UserPreferencesUserBlockDismissed

- **Type:** boolean

### UserPreferencesUserCanScheduleExternally

- **Type:** boolean

### UserPreferencesUserDebugModePref

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Description:** When `true`, the Lightning Component framework executes in debug mode for the user. Corresponds to the `Debug Mode` checkbox on the Advanced User Details page of personal settings in the user interface.

### UserPreferencesUserHasCollapsedGoogleEmbedded

- **Type:** boolean

### UserPreferencesUserHasLaunchedSidePanel

- **Type:** boolean

### UserPreferencesUserHasOptedInToSidePanel

- **Type:** boolean

### UserPreferencesUserHasRemovedGoogleEmbedded

- **Type:** boolean

### UserPreferencesUserPreferencesHideUserAppLauncherWT

- **Type:** boolean

### UserPreferencesViewQuickStartGuide

- **Type:** boolean

### UserRoleId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the user’s UserRole. Label is **Role ID**.

This is a relationship field.
- **Relationship name:** UserRole
- **Relationship type:** relationship
- **Refers to:** [UserRole](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userrole.html)

### UserType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 10.0
- **Description:** The category of user license. Each `UserType` is associated with one or more UserLicense records. Each UserLicense is associated with one or more profiles. In API version 10.0 and later, valid values include:

- Standard: user license. This user type also includes Salesforce Platform and Salesforce Platform One user licenses. Label is **Standard**.
- PowerPartner: User whose access is limited because they’re a partner and typically access the application through a partner portal or Experience Cloud site. Label is **Partner**.
- CspLitePortal: user whose access is limited because they’re an org's customer and access the application through a Customer Portal or Experience Cloud site. Label is **High Volume Portal**.
- CustomerSuccess: user whose access is limited because they’re an org's customer and access the application through a Customer Portal. Label is **Customer Portal User**.
- PowerCustomerSuccess: user whose access is limited because they’re an org's customer and access the application through a Customer Portal. Label is **Customer Portal Manager**.
 Users with this license type can view and edit data they directly own or data owned by or shared with users below them in the Customer Portal role hierarchy.
- CsnOnly: user whose access to the application is limited to Chatter. This user type includes Chatter Free and Chatter moderator users. Label is **Chatter Free**.
- Guest: user whose access is limited because they’re an unauthenticated user without login credentials. Label is ** Guest**.

### Username

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. Contains the name that a user enters to log in to the API or the user interface. The value for this field must be in the form of an email address, using all lowercase characters. It must also be unique across all organizations. If you try to create or update a User with a duplicate value for this field, the operation is rejected.

Each inserted User also counts as a license. Every organization has a maximum number of licenses. If you attempt to exceed the maximum number of licenses by inserting User records, the create request is rejected.

### WirelessEmail

- **Type:** email
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Wireless email address associated with this user. For use with Salesforce Wireless Edition. This field is available only if the Wireless and Email permissions are enabled for your organization.

As of November 2005, Salesforce Wireless Edition is no longer available for purchase. You can continue to use Wireless Edition through the end of your existing contract term if you are:

- A Professional Edition customer and purchased Wireless Edition before November 7, 2005.
- An Enterprise Edition customer who signed or renewed their Salesforce contract before November 7, 2005.

### WorkspaceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 25.0
- **Relationship name:** Workspace
- **Relationship type:** relationship
- **Refers to:** IDEWorkspace

### YubiKeySerialNumber

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### YubiKeyStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

## Usage

Use this object to query information about users and to provision and modify users in your organization. Unlike other objects, the records in the User table represent actual users—not data owned by users. Any user can query or describe User records.

For example, the following SOQL code finds users with a particular user role.

```
SELECT Id, Username 
FROM User 
WHERE UserRoleId='00ED0000000xicT'
```

Each portal user is associated with a portal account. A portal account can have a maximum of three portal roles (Executive, Manager, and User). You can select the default number of roles to be created from the user interface. The role hierarchy is maintained when you insert and delete portal roles, and roles are created bottom-up. Deleting the User role causes the Manager role to be renamed to User role. Deleting both the Executive and User roles causes the Manager role to be renamed to User role. Before deleting a role, you must assign users under that role to another role.

## Deactivate Users

You can’t delete a user in the user interface or the API. You can deactivate a user in the user interface; and you can deactivate or disable a Customer Portal or partner portal user in the user interface or the API. Because users can never be deleted, we recommend that you exercise caution when creating them.

Be aware of the expected behaviors when deactivating users. See [Considerations for Deactivating Users](https://help.salesforce.com/s/articleView?id=platform.users_deactivate_considerations.htm&type=5). The user interface provides options to auto-remove a user from teams, but the removal isn’t supported in API.

If you deactivate a user, any EntitySubscription where the user is associated with the ParentId or SubscriberId field, meaning all subscriptions both to and from the user, are soft deleted. If the user is reactivated, the subscriptions are restored. However, if you deactivate multiple users at once and these users follow each other, their subscriptions are hard deleted. In this case, the user-to-user EntitySubscription is deleted twice (double deleted). Such subscriptions can’t be restored upon user reactivation.

## Passwords

For security reasons, you can’t query User passwords via the API or the user interface. But the API allows you to set and reset User passwords using the `setPassword()` and `resetPassword()` calls. The password lockout status and the ability to reset the User locked-out status isn’t available via the API. Check and reset the User password lockout status using the user interface.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [UserChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 44.0.

- [UserFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md): Introduced in API version 18.0.

- [UserHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md): Introduced in API version 65.0.

- [UserShare](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-usershare.md)

