---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f43e34dd9cbd75bad17929ddf9a903621a856ba3f9e1fea6822a80e6b1f11f91
title: RecordActionHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-recordactionhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-recordactionhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd930909a424f922afd511e418e625dc7c43031ec6a01bd89b94b42812625b10
products:
  - Salesforce Platform
---
# RecordActionHistory

Represents the lifecycle of a RecordAction as it goes through different states.

## Version

Introduced in API version 44.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`, `delete()`

## Special Access Rules
- This object is always read-only.

## Fields

### ActionDefinitionApiName

- **Type:** string
- **Properties:** Group
- **Description:** Required. The API name of the action associated with the record. To distinguish a quick action from a flow with the same API name, we prepend "QuickAction" to the API name of every quick action.

### ActionDefinitionLabel

- **Type:** string
- **Properties:** Group
- **Description:** Required. The label of the action that took place.

### ActionType

- **Type:** picklist
- **Properties:** Defaulted on create, Group, Restricted picklist
- **Description:** Required. The type of action associated with the record.
- **Possible values:**
  - **Flow** — Flow
  - **QuickAction** — QuickAction

### IsMandatory

- **Type:** boolean
- **Properties:** Defaulted on create, Group
- **Description:** Optional. Specifies whether the action is mandatory. The default value is false.

### LoggedTime

- **Type:** datetime
- **Properties:** Filter, Sort
- **Description:** Required. The timestamp when the state change occurred.

### ParentRecordId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Required. The parent record for the associated action.

This is a relationship field.
- **Relationship name:** ParentRecord
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Address](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-address.html), [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html), AssetAccountParticipant, AssetContactParticipant, [AssetDowntimePeriod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetdowntimeperiod.html), [AssetRelationship](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetrelationship.html), [AssignedResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assignedresource.html), [AssociatedLocation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-associatedlocation.html), [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html), [CampaignMember](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaignmember.html), CarePgmEnrolleeWkOrdStep, CarePreauth, CarePreauthItem, [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html), CaseProceeding, [ChangeRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-changerequest.html), Claim, ClaimCoverage, ClaimCoveragePaymentDetail, ClaimItem, ClinicalServiceRequest, [CollaborationGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-collaborationgroup.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [ContactRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactrequest.html), [Contract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.html), [ContractLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contractlineitem.html), CoverageBenefit, CoverageBenefitItem, CustomEntityDataTemplate, EngagementInteraction, [EnhancedLetterhead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-enhancedletterhead.html), [Entitlement](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-entitlement.html), [Incident](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-incident.html), InsurancePolicy, [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [LiveChatTranscript](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechattranscript.html), [Location](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-location.html), LoyaltyProgramMember, [MaintenanceAsset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-maintenanceasset.html), [MaintenancePlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-maintenanceplan.html), MemberPlan, [MessagingSession](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingsession.html), [OperatingHours](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-operatinghours.html), [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html), [OrderSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordersummary.html), PgmRebateTypBnftMapping, PlanBenefit, PlanBenefitItem, [Pricebook2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pricebook2.html), [PricebookEntry](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pricebookentry.html), [Problem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-problem.html), [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html), [ProductConsumed](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productconsumed.html), [ProductItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productitem.html), [ProductItemTransaction](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productitemtransaction.html), [ProductRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrequest.html), [ProductRequestLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrequestlineitem.html), [ProductRequired](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrequired.html), [ProductTransfer](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-producttransfer.html), ProgramRebateTypPayoutSrc, [ProgramRebateType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-programrebatetype.html), ProgramRebateTypeBenefit, ProgramRebateTypeFilter, ProgramRebateTypePayout, PurchaserPlan, PurchaserPlanAssn, [Quote](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quote.html), [QuoteLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quotelineitem.html), RebateClaim, RebateClaimAdjustment, RebateMemberAggregateItem, RebateMemberClaimAggregate, RebateMemberProductAggregate, RebatePartnerSpecialPrcTrm, RebatePayment, RebatePayoutAdjustment, RebateProgram, RebateProgramMember, RebateProgramMemberPayout, RebateProgramPayoutPeriod, RebatePtnrSpclPrcTrmBnft, ResidentialLoanApplication, [ResourceAbsence](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-resourceabsence.html), [ResourcePreference](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-resourcepreference.html), [ReturnOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorder.html), [ReturnOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorderlineitem.html), [Scorecard](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-scorecard.html), [ServiceAppointment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceappointment.html), [ServiceContract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecontract.html), [ServiceCrew](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecrew.html), [ServiceCrewMember](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecrewmember.html), [ServiceResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresource.html), [ServiceResourceSkill](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresourceskill.html), [ServiceTerritory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritory.html), [ServiceTerritoryLocation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritorylocation.html), [ServiceTerritoryMember](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritorymember.html), [Shipment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shipment.html), [SkillRequirement](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-skillrequirement.html), [SocialPersona](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-socialpersona.html), [SocialPost](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-socialpost.html), Tenant, [TimeSheet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-timesheet.html), [TimeSheetEntry](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-timesheetentry.html), [TimeSlot](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-timeslot.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html), Vehicle, VehicleDefinition, Visit, [VoiceCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecall.html), [WorkCapacityLimit](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workcapacitylimit.html), [WorkCapacityUsage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workcapacityusage.html), [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html), [WorkOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitem.html), [WorkType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-worktype.html), [WorkTypeGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-worktypegroup.html)

### Pinned

- **Type:** picklist
- **Properties:** Defaulted on create, Group, Nillable, Restricted picklist
- **Description:** Optional. Specifies whether the action is pinned to the top or bottom, or unpinned. Possible values are:

- None
- Top
- Bottom
- **Possible values:**
  - **None** — None
  - **Top** — Top
  - **Bottom** — Bottom

### RecordActionId

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Required. The ID of the RecordAction.

### State

- **Type:** picklist
- **Properties:** Defaulted on create, Group, Restricted picklist
- **Description:** Required. The state of the action. A state change triggers the logging of a history event.
- **Possible values:**
  - **Started** — Started
  - **Paused** — Paused
  - **Resumed** — Resumed
  - **Completed** — Completed
  - **Unlinked** — Unlinked — The action was unlinked because the flow was paused and the current record for the flow interview changed.

### UserId

- **Type:** reference
- **Properties:** Group
- **Description:** Required. The user that conducted the action.

This is a polymorphic relationship field.
- **Relationship name:** User
- **Relationship type:** polymorphic
- **Refers to:** [SelfServiceUser](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-selfserviceuser.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

The RecordActionHistory object represents the lifecycle of an action on a record as it goes through different states.

The RecordActionHistory object is a big object. For this reason, when you use synchronous SOQL, SOAP, REST, Bulk, or Apex APIs to read this object, queries must follow a specific pattern or they fail. Queries must match one of these patterns and use fields in this precise order when more than one field is used.

- ParentRecordId
- ParentRecordId, LoggedTime (DESC)
- ParentRecordId, LoggedTime (DESC), RecordActionId

For example, this SOQL query follows the ParentRecordId, LoggedTime (DESC) pattern.

```
SELECT ActionDefinitionApiName, User, State FROM RecordActionHistory WHERE
          ParentRecordId = {CaseId} ORDER BY ParentRecordId, LoggedTime DESC  
```

Asynchronous SOQL queries do not need to follow a pattern, and can query any field.

Apex triggers cannot reference big object records. Use SOQL queries if you want to query RecordActionHistory records in Apex.

For more information about the Actions & Recommendations component and how it works with RecordActions, see the [Lightning Flow for Service Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.salesforce_guided_engagement.meta/salesforce_guided_engagement/salesforce_guided_engagement.htm). Learn more about big objects and how to query them in the *[Query Big Objects](https://trailhead.salesforce.com/en/modules/big_objects/units/big_objects_querying)* module on Trailhead.

## Java Example

Here’s a Java example of how to query a RecordActionHistory object.

```
public void queryHBPOs(String parentRecordId) {
	  try {
		  SimpleDateFormat format = new SimpleDateFormat("yyyy-MM-dd");

	      // query for the RecordActionHistory associated with ParentRecord
	      QueryResult queryResults = connection.query("SELECT ActionDefinitionApiName, LoggedTime, State " +
	      		"FROM RecordActionHistory WHERE ParentRecordId = '" + parentRecordId + "' LIMIT 50");
	      if (queryResults.getSize() > 0) {
	        for (int i=0;i<queryResults.getRecords().length;i++) {
	          // cast the SObject to a strongly-typed RecordActionHistory
	          RecordActionHistory raa = (RecordActionHistory)queryResults.getRecords()[i];
	          System.out.println("ActionDefinitionApiName: " + raa.getActionDefinitionApiName() + " - LoggedTime: "+ format.format(raa.getLoggedTime().getTime()) + " - State: " +
	              raa.getState());
	        }
	      }
	  } catch (Exception e) {
	      e.printStackTrace();
	  }
  }
```

