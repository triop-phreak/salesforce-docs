---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54af5c9424ea8bbbff1c8d504bde5dca1bfb9e5cbf6c590c6fd38f04a9eb94ed
title: Messaging Consent Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/fbdk/MessagingConsentObjects.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/MessagingConsentObjects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 91f4a528578006e02785a72f267dbf9e6364b9df96e711a2eced62665e92a613
products:
  - Data 360
---
# Messaging Consent Objects

Syncs Unified Messaging Consent (channel- and subscription-level) from the Marketing Objects HSDB source into the standard Communication Subscription Consent DMO.

**Version:** 1.0

## What's Included in This Data Bundle

This data bundle includes the following components:


**Stream Bundles**

- **[Consent Audit Trail](#consent-audit-trail-stream-bundle)**
- **[Messaging Channel Consent Sync](#messaging-channel-consent-sync-stream-bundle)**
- **[Messaging Subscription Consent Sync](#messaging-subscription-consent-sync-stream-bundle)**
- **[UnifiedMessagingConsent](#unifiedmessagingconsent-stream-bundle)**

## Messaging Channel Consent Sync Stream Bundle

**Data Platform:** MarketingDataConnector

**Label:** Messaging Channel Consent Sync

**Name:** MessagingChannelConsent_Sync

**Description:** MessagingChannelConsent (HSDB / MarketingData connector).

### Messaging Channel Consent Sync Data Stream Template

**Name:** MessagingChannelConsent_Sync

**Label:** Messaging Channel Consent Sync

**Version:** 1

**Object Category:** Profile

**Refresh Frequency:** HOURLY

**Refresh Mode:** INCREMENTAL

**Stream Type:** INGEST

**Source Object Name:** MessagingChannelConsent

#### Messaging Channel Consent Data Source Object

**Name:** MessagingChannelConsent

**Label:** Messaging Channel Consent

**Storage Type:** LOCAL

**Version:** 1

**External Record Identifier:** MessagingChannelConsent

**Object Type:** Object

**Source Object:** MessagingChannelConsent__dll

##### OrganizationId Data Source Field

**Name:** OrganizationId

**Label:** OrganizationId

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** OrganizationId

**Field Formula:** sourceField['OrganizationId']

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**External Data Type:** TEXT

**Is Primary Key:** true

##### SystemModstamp Data Source Field

**Name:** SystemModstamp

**Label:** SystemModstamp

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** SystemModstamp

**Field Formula:** sourceField['SystemModstamp']

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

**External Data Type:** DATE

**Is Record Modified:** true

##### CdpTenantId Data Source Field

**Name:** CdpTenantId

**Label:** CdpTenantId

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** CdpTenantId

**Field Formula:** sourceField['CdpTenantId']

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**External Data Type:** TEXT

##### UmaBusinessUnitId Data Source Field

**Name:** UmaBusinessUnitId

**Label:** UmaBusinessUnitId

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** UmaBusinessUnitId

**Field Formula:** sourceField['UmaBusinessUnitId']

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**External Data Type:** TEXT

**Is Primary Key:** true

##### ContactPointType Data Source Field

**Name:** ContactPointType

**Label:** ContactPointType

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ContactPointType

**Field Formula:** sourceField['ContactPointType']

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**External Data Type:** TEXT

##### ContactPointValue Data Source Field

**Name:** ContactPointValue

**Label:** ContactPointValue

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ContactPointValue

**Field Formula:** sourceField['ContactPointValue']

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**External Data Type:** TEXT

**Is Primary Key:** true

##### Channel Data Source Field

**Name:** Channel

**Label:** Channel

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** Channel

**Field Formula:** sourceField['Channel']

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**External Data Type:** TEXT

**Is Primary Key:** true

##### ConsentStatus Data Source Field

**Name:** ConsentStatus

**Label:** ConsentStatus

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ConsentStatus

**Field Formula:** sourceField['ConsentStatus']

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**External Data Type:** TEXT

##### ConsentCapturedDateTime Data Source Field

**Name:** ConsentCapturedDateTime

**Label:** ConsentCapturedDateTime

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** ConsentCapturedDateTime

**Field Formula:** sourceField['ConsentCapturedDateTime']

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

**External Data Type:** DATE

##### ConsentCapturedSourceType Data Source Field

**Name:** ConsentCapturedSourceType

**Label:** ConsentCapturedSourceType

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ConsentCapturedSourceType

**Field Formula:** sourceField['ConsentCapturedSourceType']

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**External Data Type:** TEXT

##### ConsentCapturedSourceName Data Source Field

**Name:** ConsentCapturedSourceName

**Label:** ConsentCapturedSourceName

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ConsentCapturedSourceName

**Field Formula:** sourceField['ConsentCapturedSourceName']

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**External Data Type:** TEXT

##### CreatedDate Data Source Field

**Name:** CreatedDate

**Label:** CreatedDate

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** CreatedDate

**Field Formula:** sourceField['CreatedDate']

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

**External Data Type:** DATE

##### UpdatedDate Data Source Field

**Name:** UpdatedDate

**Label:** UpdatedDate

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** UpdatedDate

**Field Formula:** sourceField['UpdatedDate']

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

**External Data Type:** DATE

##### MessagingChannelConsent Data Source

**Name:** MChC

**Label:** MessagingChannelConsent

**Prefix:** MChC

#### Data Connection Source Parameters

**Full Name:** objectName

**Param Name:** objectName

**Value:** MessagingChannelConsent

#### Data Connection Source Parameters

**Full Name:** incrementalColumn

**Param Name:** incrementalColumn

**Value:** SystemModstamp

## Messaging Subscription Consent Sync Stream Bundle

**Data Platform:** MarketingDataConnector

**Label:** Messaging Subscription Consent Sync

**Name:** MessagingSubscriptionConsent_Sync

**Description:** MessagingSubscriptionConsent (HSDB / MarketingData connector).

### Messaging Subscription Consent Sync Data Stream Template

**Name:** MessagingSubscriptionConsent_Sync

**Label:** Messaging Subscription Consent Sync

**Version:** 1

**Object Category:** Profile

**Refresh Frequency:** HOURLY

**Refresh Mode:** INCREMENTAL

**Stream Type:** INGEST

**Source Object Name:** MessagingSubscriptionConsent

#### Messaging Subscription Consent Data Source Object

**Name:** MessagingSubscriptionConsent

**Label:** Messaging Subscription Consent

**Storage Type:** LOCAL

**Version:** 1

**External Record Identifier:** MessagingSubscriptionConsent

**Object Type:** Object

**Source Object:** MessagingSubscriptionConsent__dll

##### MessagingSubscriptionConsent Primary Key Data Source Field

**Name:** MessagingSubscriptionConsentPrimaryKey

**Label:** MessagingSubscriptionConsent Primary Key

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** MessagingSubscriptionConsentPrimaryKey

**Field Formula:** CONCAT(sourceField['ContactPointValue'], '#', sourceField['CommunicationSubscriptionChannelTypeId'])

**Is Data Required:** false

**Is Formula:** true

**Usage Tag:** NONE

###### Data Src Data Model Field Map

**Target Field:** CommunicationSubscriptionConsentDmo.Id

**Is Filter Applied:** false

**Filter Operation Type:** Equal

###### Data Src Data Model Field Map

**Target Field:** CommunicationSubscriptionConsentDmo.NameInterfaceField

**Is Filter Applied:** false

**Filter Operation Type:** Equal

##### Data Source Data Source Field

**Name:** DataSource

**Label:** Data Source

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** DataSource

**Field Formula:** 'MarketingDataConnector_MarketingDataConnection'

**Is Data Required:** false

**Is Formula:** true

**Usage Tag:** NONE

###### Data Src Data Model Field Map

**Target Field:** CommunicationSubscriptionConsentDmo.DataSourceId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

##### Data Source Object Data Source Field

**Name:** DataSourceObject

**Label:** Data Source Object

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** DataSourceObject

**Field Formula:** 'MarketingDataConnector_MarketingDataConnection_MessagingSubscriptionConsent'

**Is Data Required:** false

**Is Formula:** true

**Usage Tag:** NONE

###### Data Src Data Model Field Map

**Target Field:** CommunicationSubscriptionConsentDmo.DataSourceObjectId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

##### OrganizationId Data Source Field

**Name:** OrganizationId

**Label:** OrganizationId

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** OrganizationId

**Field Formula:** sourceField['OrganizationId']

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**External Data Type:** TEXT

**Is Primary Key:** true

##### SystemModstamp Data Source Field

**Name:** SystemModstamp

**Label:** SystemModstamp

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** SystemModstamp

**Field Formula:** sourceField['SystemModstamp']

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

**External Data Type:** DATE

**Is Record Modified:** true

##### CdpTenantId Data Source Field

**Name:** CdpTenantId

**Label:** CdpTenantId

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** CdpTenantId

**Field Formula:** sourceField['CdpTenantId']

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**External Data Type:** TEXT

##### ContactPointValue Data Source Field

**Name:** ContactPointValue

**Label:** ContactPointValue

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ContactPointValue

**Field Formula:** sourceField['ContactPointValue']

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**External Data Type:** TEXT

**Is Primary Key:** true

###### Data Src Data Model Field Map

**Target Field:** CommunicationSubscriptionConsentDmo.ContactPointValueText

**Is Filter Applied:** false

**Filter Operation Type:** Equal

##### Channel Data Source Field

**Name:** Channel

**Label:** Channel

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** Channel

**Field Formula:** sourceField['Channel']

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**External Data Type:** TEXT

##### CommunicationSubscriptionChannelTypeId Data Source Field

**Name:** CommunicationSubscriptionChannelTypeId

**Label:** CommunicationSubscriptionChannelTypeId

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** CommunicationSubscriptionChannelTypeId

**Field Formula:** sourceField['CommunicationSubscriptionChannelTypeId']

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**External Data Type:** TEXT

**Is Primary Key:** true

###### Data Src Data Model Field Map

**Target Field:** CommunicationSubscriptionConsentDmo.CommunicationSubscriptionChannelTypeId

**Is Filter Applied:** false

**Filter Operation Type:** Equal

##### ConsentStatus Data Source Field

**Name:** ConsentStatus

**Label:** ConsentStatus

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ConsentStatus

**Field Formula:** sourceField['ConsentStatus']

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**External Data Type:** TEXT

###### Data Src Data Model Field Map

**Target Field:** CommunicationSubscriptionConsentDmo.ConsentStatus

**Is Filter Applied:** false

**Filter Operation Type:** Equal

##### ConsentCapturedDateTime Data Source Field

**Name:** ConsentCapturedDateTime

**Label:** ConsentCapturedDateTime

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** ConsentCapturedDateTime

**Field Formula:** sourceField['ConsentCapturedDateTime']

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

**External Data Type:** DATE

###### Data Src Data Model Field Map

**Target Field:** CommunicationSubscriptionConsentDmo.ConsentCapturedDateTime

**Is Filter Applied:** false

**Filter Operation Type:** Equal

##### ConsentCapturedSourceType Data Source Field

**Name:** ConsentCapturedSourceType

**Label:** ConsentCapturedSourceType

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ConsentCapturedSourceType

**Field Formula:** sourceField['ConsentCapturedSourceType']

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**External Data Type:** TEXT

###### Data Src Data Model Field Map

**Target Field:** CommunicationSubscriptionConsentDmo.ConsentCapturedSourceType

**Is Filter Applied:** false

**Filter Operation Type:** Equal

##### ConsentCapturedSourceName Data Source Field

**Name:** ConsentCapturedSourceName

**Label:** ConsentCapturedSourceName

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ConsentCapturedSourceName

**Field Formula:** sourceField['ConsentCapturedSourceName']

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**External Data Type:** TEXT

###### Data Src Data Model Field Map

**Target Field:** CommunicationSubscriptionConsentDmo.ConsentCapturedSourceName

**Is Filter Applied:** false

**Filter Operation Type:** Equal

##### CreatedDate Data Source Field

**Name:** CreatedDate

**Label:** CreatedDate

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** CreatedDate

**Field Formula:** sourceField['CreatedDate']

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

**External Data Type:** DATE

##### UpdatedDate Data Source Field

**Name:** UpdatedDate

**Label:** UpdatedDate

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** UpdatedDate

**Field Formula:** sourceField['UpdatedDate']

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

**External Data Type:** DATE

###### Data Src Data Model Field Map

**Target Field:** CommunicationSubscriptionConsentDmo.LastModifiedDate

**Is Filter Applied:** false

**Filter Operation Type:** Equal

##### MessagingSubscriptionConsent Data Source

**Name:** MSuC

**Label:** MessagingSubscriptionConsent

**Prefix:** MSuC

#### Data Connection Source Parameters

**Full Name:** objectName

**Param Name:** objectName

**Value:** MessagingSubscriptionConsent

#### Data Connection Source Parameters

**Full Name:** incrementalColumn

**Param Name:** incrementalColumn

**Value:** SystemModstamp

## Consent Audit Trail Stream Bundle

**Data Platform:** Ingest_Api

**Label:** Consent Audit Trail

**Name:** ConsentAuditTrail_Sync

**Description:** Consent Audit Trail (CDP Ingest API).

### Consent Audit Trail Data Stream Template

**Name:** ConsentAuditTrail_Sync

**Label:** Consent Audit Trail

**Version:** 1

**Object Category:** Related

**Refresh Frequency:** NONE

**Refresh Mode:** UPSERT

#### Consent Audit Trail Data Source Object

**Name:** ConsentAuditTrail

**Label:** Consent Audit Trail

**Version:** 1

**External Record Identifier:** ConsentAuditTrail

**Object Type:** Object

**Source Object:** ConsentAuditTrail__dll

##### ChannelType Data Source Field

**Name:** ChannelType

**Label:** ChannelType

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ChannelType

**Field Formula:** sourceField['ChannelType']

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

##### CommunicationSubscriptionChannelTypeId Data Source Field

**Name:** CommunicationSubscriptionChannelTypeId

**Label:** CommunicationSubscriptionChannelTypeId

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** CommunicationSubscriptionChannelTypeId

**Field Formula:** sourceField['CommunicationSubscriptionChannelTypeId']

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

##### ConsentCapturedSourceDetails Data Source Field

**Name:** ConsentCapturedSourceDetails

**Label:** ConsentCapturedSourceDetails

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ConsentCapturedSourceDetails

**Field Formula:** sourceField['ConsentCapturedSourceDetails']

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

##### ConsentCapturedSourceName Data Source Field

**Name:** ConsentCapturedSourceName

**Label:** ConsentCapturedSourceName

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ConsentCapturedSourceName

**Field Formula:** sourceField['ConsentCapturedSourceName']

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

##### ConsentCapturedSourceType Data Source Field

**Name:** ConsentCapturedSourceType

**Label:** ConsentCapturedSourceType

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ConsentCapturedSourceType

**Field Formula:** sourceField['ConsentCapturedSourceType']

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

##### ConsentCaptureSourceDateTime Data Source Field

**Name:** ConsentCaptureSourceDateTime

**Label:** ConsentCaptureSourceDateTime

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ConsentCaptureSourceDateTime

**Field Formula:** sourceField['ConsentCaptureSourceDateTime']

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

##### ConsentLevel Data Source Field

**Name:** ConsentLevel

**Label:** ConsentLevel

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ConsentLevel

**Field Formula:** sourceField['ConsentLevel']

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

##### ConsentStatus Data Source Field

**Name:** ConsentStatus

**Label:** ConsentStatus

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ConsentStatus

**Field Formula:** sourceField['ConsentStatus']

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

##### ConsentUpdateAction Data Source Field

**Name:** ConsentUpdateAction

**Label:** ConsentUpdateAction

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ConsentUpdateAction

**Field Formula:** sourceField['ConsentUpdateAction']

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

##### ContactPointType Data Source Field

**Name:** ContactPointType

**Label:** ContactPointType

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ContactPointType

**Field Formula:** sourceField['ContactPointType']

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

##### ContactPointValue Data Source Field

**Name:** ContactPointValue

**Label:** ContactPointValue

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** ContactPointValue

**Field Formula:** sourceField['ContactPointValue']

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

##### DataSource Data Source Field

**Name:** DataSource

**Label:** DataSource

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** DataSource

**Field Formula:** ConsentAuditTrail

**Is Data Required:** false

**Is Formula:** true

**Usage Tag:** NONE

##### DataSourceObject Data Source Field

**Name:** DataSourceObject

**Label:** DataSourceObject

**Data Type:** Text

**Definition Creation Type:** System

**External Name:** DataSourceObject

**Field Formula:** ConsentAuditTrail

**Is Data Required:** false

**Is Formula:** true

**Usage Tag:** NONE

##### Id Data Source Field

**Name:** Id

**Label:** Id

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** Id

**Field Formula:** sourceField['Id']

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

**Is Primary Key:** true

##### PartyId Data Source Field

**Name:** PartyId

**Label:** PartyId

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** PartyId

**Field Formula:** sourceField['PartyId']

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

##### PassedConsentStatus Data Source Field

**Name:** PassedConsentStatus

**Label:** PassedConsentStatus

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** PassedConsentStatus

**Field Formula:** sourceField['PassedConsentStatus']

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

##### SenderId Data Source Field

**Name:** SenderId

**Label:** SenderId

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** SenderId

**Field Formula:** sourceField['SenderId']

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

##### TimeStamp Data Source Field

**Name:** TimeStamp

**Label:** TimeStamp

**Data Type:** DateTime

**Definition Creation Type:** Custom

**External Name:** TimeStamp

**Field Formula:** sourceField['TimeStamp']

**Is Data Required:** true

**Is Formula:** false

**Usage Tag:** NONE

**Version Number:** 1.0

##### UmaBusinessUnitId Data Source Field

**Name:** UmaBusinessUnitId

**Label:** UmaBusinessUnitId

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** UmaBusinessUnitId

**Field Formula:** sourceField['UmaBusinessUnitId']

**Is Data Required:** false

**Is Formula:** false

**Usage Tag:** NONE

##### Ext Data Tran Object Tmpl

**Data Source Object:** ConsentAuditTrail

**Source Object Name:** ConsentAuditTrail

**External Data Tran Object:** ConsentAuditTrail

**External Name:** ConsentAuditTrail

**Master Label:** ConsentAuditTrail

**Developer Name:** ConsentAuditTrail

###### Ext Data Tran Field Tmpl

**Full Name:** ChannelType

**Data Source Field:** ConsentAuditTrail.ChannelType__c

**External Data Tran Field:** ChannelType

**External Name:** ChannelType

**Is Data Required:** false

**Master Label:** ChannelType

**Source Field Name:** ChannelType

**Developer Name:** ChannelType

###### Ext Data Tran Field Tmpl

**Full Name:** CommunicationSubscriptionChannelTypeId

**Data Source Field:** ConsentAuditTrail.CommunicationSubscriptionChannelTypeId__c

**External Data Tran Field:** CommunicationSubscriptionChannelTypeId

**External Name:** CommunicationSubscriptionChannelTypeId

**Is Data Required:** false

**Master Label:** CommunicationSubscriptionChannelTypeId

**Source Field Name:** CommunicationSubscriptionChannelTypeId

**Developer Name:** CommunicationSubscriptionChannelTypeId

###### Ext Data Tran Field Tmpl

**Full Name:** ConsentCapturedSourceDetails

**Data Source Field:** ConsentAuditTrail.ConsentCapturedSourceDetails__c

**External Data Tran Field:** ConsentCapturedSourceDetails

**External Name:** ConsentCapturedSourceDetails

**Is Data Required:** false

**Master Label:** ConsentCapturedSourceDetails

**Source Field Name:** ConsentCapturedSourceDetails

**Developer Name:** ConsentCapturedSourceDetails

###### Ext Data Tran Field Tmpl

**Full Name:** ConsentCapturedSourceName

**Data Source Field:** ConsentAuditTrail.ConsentCapturedSourceName__c

**External Data Tran Field:** ConsentCapturedSourceName

**External Name:** ConsentCapturedSourceName

**Is Data Required:** false

**Master Label:** ConsentCapturedSourceName

**Source Field Name:** ConsentCapturedSourceName

**Developer Name:** ConsentCapturedSourceName

###### Ext Data Tran Field Tmpl

**Full Name:** ConsentCapturedSourceType

**Data Source Field:** ConsentAuditTrail.ConsentCapturedSourceType__c

**External Data Tran Field:** ConsentCapturedSourceType

**External Name:** ConsentCapturedSourceType

**Is Data Required:** false

**Master Label:** ConsentCapturedSourceType

**Source Field Name:** ConsentCapturedSourceType

**Developer Name:** ConsentCapturedSourceType

###### Ext Data Tran Field Tmpl

**Full Name:** ConsentCaptureSourceDateTime

**Data Source Field:** ConsentAuditTrail.ConsentCaptureSourceDateTime__c

**External Data Tran Field:** ConsentCaptureSourceDateTime

**External Name:** ConsentCaptureSourceDateTime

**Is Data Required:** false

**Master Label:** ConsentCaptureSourceDateTime

**Source Field Name:** ConsentCaptureSourceDateTime

**Developer Name:** ConsentCaptureSourceDateTime

###### Ext Data Tran Field Tmpl

**Full Name:** ConsentLevel

**Data Source Field:** ConsentAuditTrail.ConsentLevel__c

**External Data Tran Field:** ConsentLevel

**External Name:** ConsentLevel

**Is Data Required:** false

**Master Label:** ConsentLevel

**Source Field Name:** ConsentLevel

**Developer Name:** ConsentLevel

###### Ext Data Tran Field Tmpl

**Full Name:** ConsentStatus

**Data Source Field:** ConsentAuditTrail.ConsentStatus__c

**External Data Tran Field:** ConsentStatus

**External Name:** ConsentStatus

**Is Data Required:** false

**Master Label:** ConsentStatus

**Source Field Name:** ConsentStatus

**Developer Name:** ConsentStatus

###### Ext Data Tran Field Tmpl

**Full Name:** ConsentUpdateAction

**Data Source Field:** ConsentAuditTrail.ConsentUpdateAction__c

**External Data Tran Field:** ConsentUpdateAction

**External Name:** ConsentUpdateAction

**Is Data Required:** false

**Master Label:** ConsentUpdateAction

**Source Field Name:** ConsentUpdateAction

**Developer Name:** ConsentUpdateAction

###### Ext Data Tran Field Tmpl

**Full Name:** ContactPointType

**Data Source Field:** ConsentAuditTrail.ContactPointType__c

**External Data Tran Field:** ContactPointType

**External Name:** ContactPointType

**Is Data Required:** false

**Master Label:** ContactPointType

**Source Field Name:** ContactPointType

**Developer Name:** ContactPointType

###### Ext Data Tran Field Tmpl

**Full Name:** ContactPointValue

**Data Source Field:** ConsentAuditTrail.ContactPointValue__c

**External Data Tran Field:** ContactPointValue

**External Name:** ContactPointValue

**Is Data Required:** false

**Master Label:** ContactPointValue

**Source Field Name:** ContactPointValue

**Developer Name:** ContactPointValue

###### Ext Data Tran Field Tmpl

**Full Name:** Id

**Data Source Field:** ConsentAuditTrail.Id__c

**External Data Tran Field:** Id

**External Name:** Id

**Is Data Required:** false

**Master Label:** Id

**Source Field Name:** Id

**Developer Name:** Id

###### Ext Data Tran Field Tmpl

**Full Name:** PartyId

**Data Source Field:** ConsentAuditTrail.PartyId__c

**External Data Tran Field:** PartyId

**External Name:** PartyId

**Is Data Required:** false

**Master Label:** PartyId

**Source Field Name:** PartyId

**Developer Name:** PartyId

###### Ext Data Tran Field Tmpl

**Full Name:** PassedConsentStatus

**Data Source Field:** ConsentAuditTrail.PassedConsentStatus__c

**External Data Tran Field:** PassedConsentStatus

**External Name:** PassedConsentStatus

**Is Data Required:** false

**Master Label:** PassedConsentStatus

**Source Field Name:** PassedConsentStatus

**Developer Name:** PassedConsentStatus

###### Ext Data Tran Field Tmpl

**Full Name:** SenderId

**Data Source Field:** ConsentAuditTrail.SenderId__c

**External Data Tran Field:** SenderId

**External Name:** SenderId

**Is Data Required:** false

**Master Label:** SenderId

**Source Field Name:** SenderId

**Developer Name:** SenderId

###### Ext Data Tran Field Tmpl

**Full Name:** TimeStamp

**Data Source Field:** ConsentAuditTrail.TimeStamp__c

**External Data Tran Field:** TimeStamp

**External Name:** TimeStamp

**Is Data Required:** false

**Master Label:** TimeStamp

**Source Field Name:** TimeStamp

**Developer Name:** TimeStamp

###### Ext Data Tran Field Tmpl

**Full Name:** UmaBusinessUnitId

**Data Source Field:** ConsentAuditTrail.UmaBusinessUnitId__c

**External Data Tran Field:** UmaBusinessUnitId

**External Name:** UmaBusinessUnitId

**Is Data Required:** false

**Master Label:** UmaBusinessUnitId

**Source Field Name:** UmaBusinessUnitId

**Developer Name:** UmaBusinessUnitId

##### ConsentAuditTrail Data Source

**Name:** CAT

**Label:** ConsentAuditTrail

**Prefix:** CAT

## UnifiedMessagingConsent Stream Bundle

**Data Platform:** Salesforce_Sales_and_Service_Cloud

**Label:** UnifiedMessagingConsent

**Name:** UnifiedMessagingConsent

### CommSubscriptionChannelType Data Stream Template

**Name:** CommSubscriptionChannelType

**Refresh Frequency:** STREAMING

**Refresh Mode:** UPSERT

#### Data Source Object

**Source Object:** CommSubscriptionChannelType

##### DMO Mapping

**DMO Name:** CommunicationSubscriptionChannelTypeDmo

### CommSubscription Data Stream Template

**Name:** CommSubscription

**Refresh Frequency:** STREAMING

**Refresh Mode:** UPSERT

#### Data Source Object

**Source Object:** CommSubscription

##### DMO Mapping

**DMO Name:** CommunicationSubscriptionDmo

### EngagementChannelType Data Stream Template

**Name:** EngagementChannelType

**Refresh Frequency:** STREAMING

**Refresh Mode:** UPSERT

#### Data Source Object

**Source Object:** EngagementChannelType

##### DMO Mapping

**DMO Name:** EngagementChannelTypeDmo

### MessagingChannelUsage Data Stream Template

**Name:** MessagingChannelUsage

**Refresh Frequency:** BATCH

**Refresh Mode:** UPSERT

#### Data Source Object

**Source Object:** MessagingChannelUsage

##### DMO Mapping

**DMO Name:** EngagementChannelUsageDmo

### MessagingChannel Data Stream Template

**Name:** MessagingChannel

**Refresh Frequency:** BATCH

**Refresh Mode:** UPSERT

#### Data Source Object

**Source Object:** MessagingChannel

##### DMO Mapping

**DMO Name:** EngagementChannelDmo

