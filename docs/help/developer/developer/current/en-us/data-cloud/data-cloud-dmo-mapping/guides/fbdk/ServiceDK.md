---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: acff814008943acbd1b391b142f6913712cc64d1e27987613a1b502b20f165c4
title: Service
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/fbdk/ServiceDK.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/ServiceDK.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39c9a85a0cc028bfd0886a1b97dd120ec8089a44c501becfaee02e7a6f271b23
products:
  - Data 360
---
# Service

Data kit includes a preconfigured CRM Service Bundle data stream.

**Version:** 1.0

## What's Included in This Data Bundle

This data bundle includes the following components:


**Stream Bundles**

- **[Service](#service-stream-bundle)**

## Service Stream Bundle

**Data Platform:** Salesforce_Sales_and_Service_Cloud

**Label:** Service

**Name:** Service

**Description:** Automate service processes and streamline workflows to transform the agent experience.

**Icon:** /img/sfdc_bundles/Service_Icon_Circle_RGB.png

### Account Data Stream Template

**Name:** Account

**Refresh Frequency:** HOURLY

**Refresh Mode:** UPSERT

#### Data Source Object

**Source Object:** Account

##### DMO Mapping

**DMO Name:** AccountDmo

##### DMO Mapping

**DMO Name:** ContactPointAddressDmo

##### DMO Mapping

**DMO Name:** ContactPointPhoneDmo

### AgentWork Data Stream Template

**Name:** AgentWork

**Refresh Frequency:** HOURLY

**Refresh Mode:** UPSERT

#### Data Source Object

**Source Object:** AgentWork

##### DMO Mapping

**DMO Name:** AgentWorkDmo

##### Field Set Extension

###### RelatedToObject Data Source Field

**Name:** RelatedToObject

**Label:** RelatedToObject

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** RelatedToObject

**Field Formula:** IF(LEFT(sourceField['WorkItemId'],3)=="500","Case",IF(LEFT(sourceField['WorkItemId'],3)=="570","Chat",IF(LEFT(sourceField['WorkItemId'],3)=="0Mw","MessagingSession",IF(LEFT(sourceField['WorkItemId'],3)=="0LQ","Voice","Unknown"))))

**Is Data Required:** false

**Is Formula:** true

**Usage Tag:** NONE

### AgentWorkSkill Data Stream Template

**Name:** AgentWorkSkill

**Refresh Frequency:** HOURLY

**Refresh Mode:** UPSERT

#### Data Source Object

**Source Object:** AgentWorkSkill

##### DMO Mapping

**DMO Name:** AgentWorkSkillDmo

### BusinessHours Data Stream Template

**Name:** BusinessHours

**Refresh Frequency:** HOURLY

**Refresh Mode:** UPSERT

#### Data Source Object

**Source Object:** BusinessHours

##### DMO Mapping

**DMO Name:** OperatingHoursDmo

### Case Data Stream Template

**Name:** Case

**Refresh Frequency:** HOURLY

**Refresh Mode:** UPSERT

#### Data Source Object

**Source Object:** Case

##### DMO Mapping

**DMO Name:** CaseDmo

### CaseMilestone Data Stream Template

**Name:** CaseMilestone

**Refresh Frequency:** HOURLY

**Refresh Mode:** UPSERT

#### Data Source Object

**Source Object:** CaseMilestone

##### DMO Mapping

**DMO Name:** CaseMilestoneDmo

##### Field Set Extension

###### IsCompletedToBoolean Data Source Field

**Name:** IsCompletedToBoolean

**Label:** IsCompletedToBoolean

**Data Type:** Boolean

**Definition Creation Type:** Custom

**External Name:** IsCompletedToBoolean

**Field Formula:** sourceField['IsCompleted']

**Is Data Required:** false

**Is Formula:** true

**Usage Tag:** NONE

###### IsDeletedToBoolean Data Source Field

**Name:** IsDeletedToBoolean

**Label:** IsDeletedToBoolean

**Data Type:** Boolean

**Definition Creation Type:** Custom

**External Name:** IsDeletedToBoolean

**Field Formula:** sourceField['IsDeleted']

**Is Data Required:** false

**Is Formula:** true

**Usage Tag:** NONE

###### IsPausedToBoolean Data Source Field

**Name:** IsPausedToBoolean

**Label:** IsPausedToBoolean

**Data Type:** Boolean

**Definition Creation Type:** Custom

**External Name:** IsPausedToBoolean

**Field Formula:** sourceField['IsPaused']

**Is Data Required:** false

**Is Formula:** true

**Usage Tag:** NONE

###### IsViolatedToBoolean Data Source Field

**Name:** IsViolatedToBoolean

**Label:** IsViolatedToBoolean

**Data Type:** Boolean

**Definition Creation Type:** Custom

**External Name:** IsViolatedToBoolean

**Field Formula:** sourceField['IsViolated']

**Is Data Required:** false

**Is Formula:** true

**Usage Tag:** NONE

### MilestoneType Data Stream Template

**Name:** MilestoneType

**Refresh Frequency:** HOURLY

**Refresh Mode:** UPSERT

#### Data Source Object

**Source Object:** MilestoneType

##### DMO Mapping

**DMO Name:** CaseMilestoneTypeDmo

### CaseHistory2 Data Stream Template

**Name:** CaseHistory2

**Refresh Frequency:** HOURLY

**Refresh Mode:** UPSERT

#### Data Source Object

**Source Object:** CaseHistory2

##### DMO Mapping

**DMO Name:** CaseUpdateDmo

### Contact Data Stream Template

**Name:** Contact

**Refresh Frequency:** HOURLY

**Refresh Mode:** UPSERT

#### Data Source Object

**Source Object:** Contact

##### DMO Mapping

**DMO Name:** AccountContactDmo

##### DMO Mapping

**DMO Name:** IndividualDmo

##### DMO Mapping

**DMO Name:** ContactPointPhoneDmo

##### DMO Mapping

**DMO Name:** ContactPointAddressDmo

##### DMO Mapping

**DMO Name:** ContactPointEmailDmo

### EmailMessage Data Stream Template

**Name:** EmailMessage

**Refresh Frequency:** HOURLY

**Refresh Mode:** UPSERT

#### Data Source Object

**Source Object:** EmailMessage

##### DMO Mapping

**DMO Name:** EmailMessageDmo

### Group Data Stream Template

**Name:** Group

**Refresh Frequency:** HOURLY

**Refresh Mode:** UPSERT

#### Data Source Object

**Source Object:** Group

##### DMO Mapping

**DMO Name:** UserGroupDmo

##### Field Set Extension

###### hasRoutingConfiguration Data Source Field

**Name:** hasRoutingConfiguration

**Label:** hasRoutingConfiguration

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** hasRoutingConfiguration

**Field Formula:** IF(NOT(ISEMPTY(sourceField['QueueRoutingConfigId'])),'True','False')

**Is Data Required:** false

**Is Formula:** true

**Usage Tag:** NONE

###### IsQueue Data Source Field

**Name:** IsQueue

**Label:** IsQueue

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsQueue

**Field Formula:** sourceField['Type'] == "Queue"

**Is Data Required:** false

**Is Formula:** true

**Usage Tag:** NONE

###### IsRegularGroup Data Source Field

**Name:** IsRegularGroup

**Label:** IsRegularGroup

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsRegularGroup

**Field Formula:** sourceField['Type'] != "Queue"

**Is Data Required:** false

**Is Formula:** true

**Usage Tag:** NONE

### GroupMember Data Stream Template

**Name:** GroupMember

**Refresh Frequency:** HOURLY

**Refresh Mode:** UPSERT

#### Data Source Object

**Source Object:** GroupMember

##### DMO Mapping

**DMO Name:** UserGroupRelationshipDmo

##### Field Set Extension

###### RelatedUserGroupId Data Source Field

**Name:** RelatedUserGroupId

**Label:** RelatedUserGroupId

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** RelatedUserGroupId

**Field Formula:** IF(LEFT(sourceField['UserOrGroupId'],3)=='00G',sourceField['UserOrGroupId'],'')

**Is Data Required:** false

**Is Formula:** true

**Usage Tag:** NONE

###### RelatedUserId Data Source Field

**Name:** RelatedUserId

**Label:** RelatedUserId

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** RelatedUserId

**Field Formula:** IF(LEFT(sourceField['UserOrGroupId'],3)=='005',sourceField['UserOrGroupId'],'')

**Is Data Required:** false

**Is Formula:** true

**Usage Tag:** NONE

### ServicePresenceStatus Data Stream Template

**Name:** ServicePresenceStatus

**Refresh Frequency:** HOURLY

**Refresh Mode:** UPSERT

#### Data Source Object

**Source Object:** ServicePresenceStatus

##### DMO Mapping

**DMO Name:** ServicePresenceStatusDmo

### Skill Data Stream Template

**Name:** Skill

**Refresh Frequency:** HOURLY

**Refresh Mode:** UPSERT

#### Data Source Object

**Source Object:** Skill

##### DMO Mapping

**DMO Name:** SkillDmo

### User Data Stream Template

**Name:** User

**Refresh Frequency:** HOURLY

**Refresh Mode:** UPSERT

#### Data Source Object

**Source Object:** User

##### DMO Mapping

**DMO Name:** UserDmo

### UserRole Data Stream Template

**Name:** UserRole

**Refresh Frequency:** HOURLY

**Refresh Mode:** UPSERT

#### Data Source Object

**Source Object:** UserRole

##### DMO Mapping

**DMO Name:** UserRoleDmo

##### Field Set Extension

###### IsRole Data Source Field

**Name:** IsRole

**Label:** IsRole

**Data Type:** Text

**Definition Creation Type:** Custom

**External Name:** IsRole

**Field Formula:** true

**Is Data Required:** false

**Is Formula:** true

**Usage Tag:** NONE

### UserServicePresence Data Stream Template

**Name:** UserServicePresence

**Refresh Frequency:** HOURLY

**Refresh Mode:** UPSERT

#### Data Source Object

**Source Object:** UserServicePresence

##### DMO Mapping

**DMO Name:** AgentServicePresenceDmo

