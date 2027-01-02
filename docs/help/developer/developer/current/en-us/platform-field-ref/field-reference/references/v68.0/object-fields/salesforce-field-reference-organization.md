---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e66380b1c665a13c480e0b87987b8b72d262f188a2c8a682caa491ccbe15a98f
title: Organization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-organization.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-organization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70f25c2d670d18374ba59b9fcb21d5d06dc2223f1d8499f70b199168e1d2d465
products:
  - Salesforce Platform
---

# Organization

Represents key configuration information for an organization.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Organization](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_organization.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Address`|Address|address| | | | |
|`City`|City|string| |40| | |
|`ComplianceBccEmail`|Compliance BCC Email|email| |80| | |
|`Country`|Country|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DefaultAccountAccess`|Default Account Access|picklist| |40| | |
|`DefaultCalendarAccess`|Default Calendar Access|picklist| |40| | |
|`DefaultCampaignAccess`|Default Campaign Access|picklist| |40| | |
|`DefaultCaseAccess`|Default Case Access|picklist| |40| | |
|`DefaultContactAccess`|Default Contact Access|picklist| |40| | |
|`DefaultLeadAccess`|Default Lead Access|picklist| |40| | |
|`DefaultLocaleSidKey`|Locale|picklist| |40| | |
|`DefaultOpportunityAccess`|Default Opportunity Access|picklist| |40| | |
|`DefaultPricebookAccess`|Default Price Book Access|picklist| |40| | |
|`DelegatedAuthenticationServiceUrl`|Single Sign-On Gateway URL|url| |255| | |
|`Division`|Division|string| |80| | |
|`Fax`|Fax|phone| |40| | |
|`FiscalYearStartMonth`|Fiscal Year Starts In|int|9| | | |
|`GeocodeAccuracy`|Geocode Accuracy|picklist| |40| | |
|`Id`|Organization ID|id| |18| | |
|`InstanceName`|Instance Name|string| |40| | |
|`IsReadOnly`|Is Read Only|boolean| | | | |
|`IsSandbox`|Is Sandbox|boolean| | | | |
|`LanguageLocaleKey`|Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Latitude`|Latitude|double| | |18|15|
|`Longitude`|Longitude|double| | |18|15|
|`MonthlyPageViewsEntitlement`|Monthly Page Views Allowed|int|9| | | |
|`MonthlyPageViewsUsed`|Monthly Page Views Used|int|9| | | |
|`Name`|Name|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`NumKnowledgeService`|Knowledge Licenses|int|9| | | |
|`OrganizationType`|Edition|picklist| |40| | |
|`Phone`|Phone|phone| |40| | |
|`PostalCode`|Zip/Postal Code|string| |20| | |
|`PreferencesAutoSelectIndividualOnMerge`|AutoSelectIndividualOnMerge|boolean| | | | |
|`PreferencesConsentManagementEnabled`|ConsentManagementEnabled|boolean| | | | |
|`PreferencesLightningLoginEnabled`|LightningLoginEnabled|boolean| | | | |
|`PreferencesOnlyLLPermUserAllowed`|OnlyLLPermUserAllowed|boolean| | | | |
|`PreferencesRequireOpportunityProducts`|RequireOpportunityProducts|boolean| | | | |
|`PrimaryContact`|Primary Contact|string| |80| | |
|`ReceivesAdminInfoEmails`|Info Emails Admin|boolean| | | | |
|`ReceivesInfoEmails`|Info Emails|boolean| | | | |
|`SignupCountryIsoCode`|Signup Country|string| |2| | |
|`State`|State/Province|string| |80| | |
|`Street`|Street|textarea| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TimeZoneSidKey`|Time Zone|picklist| |40| | |
|`TrialExpirationDate`|Trial Expiration Date|datetime| | | | |
|`UiSkin`|UI Skin|picklist| |40| | |
|`UsesStartDateAsFiscalYearName`|Fiscal Year Name by Start|boolean| | | | |
|`WebToCaseDefaultOrigin`|Web to Cases Default Origin|string| |40| | |

