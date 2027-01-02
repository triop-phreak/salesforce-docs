---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bab6de393290918e9b4b8246742eee8a3fd28e0443e2fca053a0667c1c6ad83b
title: VoiceOrgSetting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-voiceorgsetting.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voiceorgsetting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e29058340776cfb83eaafbfce9d08f0e0cfa624830454484c09fa8d6adc90f8
products:
  - Salesforce Platform
---
# VoiceOrgSetting

Represents the org's customized voice settings.

## Version

Introduced in API version 46.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ConsentMessage

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 49.0
- **Description:** A custom message displayed for recording consent.

### CustomDisposition

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** If set, this field identifies which custom field in the Activity object is used as the call dispositions picklist.
- **Possible values:**
  - **AccountContactRole**
  - **AccountOwnership**
  - **AccountRating**
  - **AccountType**
  - **AgeOver**
  - **AssetRelationshipType**
  - **AssetStatus**
  - **AssociatedLocationType**
  - **BuyerAttributes**
  - **CampaignMemberStatus**
  - **CaseContactRole**
  - **CaseOrigin**
  - **CasePriority**
  - **CaseReason**
  - **CaseStatus**
  - **CaseType**
  - **ComplianceGroup**
  - **ConsequenceOfFailure**
  - **ContactPointAddressType**
  - **ContactPointUsageType**
  - **ContactRequestReason**
  - **ContactRequestRequestedChannel**
  - **ContactRequestStatus**
  - **ContactRole**
  - **ContractContactRole**
  - **ContractStatus**
  - **DataImportRefreshHours**
  - **DataModelSupplierType**
  - **DigitalAssetStatus**
  - **EventSubject**
  - **EventType**
  - **ExceptionType**
  - **FieldBusinessStatus**
  - **FieldClassification**
  - **FiscalYearPeriodName**
  - **FiscalYearPeriodPrefix**
  - **FiscalYearQuarterName**
  - **FiscalYearQuarterPrefix**
  - **FlowEnvironment**
  - **ForecastCategoryName**
  - **ForecastingItemCategory**
  - **GenderIdentity**
  - **IdeaMultiCategory**
  - **IdeaStatus**
  - **Industry**
  - **LeadSource**
  - **LeadStatus**
  - **LocationType**
  - **MilitaryService**
  - **OpportunityCompetitor**
  - **OpportunityStage**
  - **OpportunityType**
  - **OrderStatus**
  - **OrderType**
  - **OrgMetricCategory**
  - **OrgMetricErrorMessage**
  - **OrgMetricImplEffort**
  - **OrgMetricStatus**
  - **OrgMetricType**
  - **PartnerRole**
  - **ProcessExceptionCategory**
  - **ProcessExceptionPriority**
  - **ProcessExceptionSeverity**
  - **ProcessExceptionStatus**
  - **Product2Family**
  - **Pronoun**
  - **QuantityUnitOfMeasure**
  - **QuickTextCategory**
  - **QuickTextChannel**
  - **SalesEngagementActivityType**
  - **SalesTeamRole**
  - **Salutation**
  - **ScorecardMetricCategory**
  - **SecurityClassification**
  - **SocialPostClassification**
  - **SocialPostEngagementLevel**
  - **SocialPostReviewedStatus**
  - **SolutionStatus**
  - **StatusReason**
  - **TaskPriority**
  - **TaskStatus**
  - **TaskSubject**
  - **TaskType**
  - **WorkOrderLineItemStatus**
  - **WorkOrderPriority**
  - **WorkOrderStatus**

### DefaultDisposition

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Identifies which picklist value set is used as default for call dispositions.
- **Possible values:**
  - **AccountContactRole**
  - **AccountOwnership**
  - **AccountRating**
  - **AccountType**
  - **AgeOver**
  - **AssetRelationshipType**
  - **AssetStatus**
  - **AssociatedLocationType**
  - **BuyerAttributes**
  - **CampaignMemberStatus**
  - **CaseContactRole**
  - **CaseOrigin**
  - **CasePriority**
  - **CaseReason**
  - **CaseStatus**
  - **CaseType**
  - **ComplianceGroup**
  - **ConsequenceOfFailure**
  - **ContactPointAddressType**
  - **ContactPointUsageType**
  - **ContactRequestReason**
  - **ContactRequestRequestedChannel**
  - **ContactRequestStatus**
  - **ContactRole**
  - **ContractContactRole**
  - **ContractStatus**
  - **DataImportRefreshHours**
  - **DataModelSupplierType**
  - **DigitalAssetStatus**
  - **EventSubject**
  - **EventType**
  - **ExceptionType**
  - **FieldBusinessStatus**
  - **FieldClassification**
  - **FiscalYearPeriodName**
  - **FiscalYearPeriodPrefix**
  - **FiscalYearQuarterName**
  - **FiscalYearQuarterPrefix**
  - **FlowEnvironment**
  - **ForecastCategoryName**
  - **ForecastingItemCategory**
  - **GenderIdentity**
  - **IdeaMultiCategory**
  - **IdeaStatus**
  - **Industry**
  - **LeadSource**
  - **LeadStatus**
  - **LocationType**
  - **MilitaryService**
  - **OpportunityCompetitor**
  - **OpportunityStage**
  - **OpportunityType**
  - **OrderStatus**
  - **OrderType**
  - **OrgMetricCategory**
  - **OrgMetricErrorMessage**
  - **OrgMetricImplEffort**
  - **OrgMetricStatus**
  - **OrgMetricType**
  - **PartnerRole**
  - **ProcessExceptionCategory**
  - **ProcessExceptionPriority**
  - **ProcessExceptionSeverity**
  - **ProcessExceptionStatus**
  - **Product2Family**
  - **Pronoun**
  - **QuantityUnitOfMeasure**
  - **QuickTextCategory**
  - **QuickTextChannel**
  - **SalesEngagementActivityType**
  - **SalesTeamRole**
  - **Salutation**
  - **ScorecardMetricCategory**
  - **SecurityClassification**
  - **SocialPostClassification**
  - **SocialPostEngagementLevel**
  - **SocialPostReviewedStatus**
  - **SolutionStatus**
  - **StatusReason**
  - **TaskPriority**
  - **TaskStatus**
  - **TaskSubject**
  - **TaskType**
  - **WorkOrderLineItemStatus**
  - **WorkOrderPriority**
  - **WorkOrderStatus**

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters and must be unique in your organization. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the MasterLabel.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The label of the voice org setting.

