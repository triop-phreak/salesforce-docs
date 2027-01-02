---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8030351547dda62b1f0cd935deeeb67eb84d081a3d0da2cd9a959a0fcf15e0dd
title: RecordAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-recordaction.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-recordaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e0f15e1abcb465c130132fad5fc5ce69203d915c5267c919cb9fd7d7b616748
products:
  - Salesforce Platform
---
# RecordAction

Represents a relationship between a record and an action, such as a flow. Create a RecordAction for every action that you want to associate with a particular record.

**note:** Access to the RecordAction object is determined by a user’s access to the associated parent record.

## Version

Introduced in API version 42.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- As of Summer ’20 and later, only authenticated internal and external users can access this object.

## Fields

### ActionDefinition

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Required in Lightning Flow for Service implementations that use version 44.0 or later of the API. The API name of the action to associate with the record; for example, the API name of a flow. Use this field rather than FlowDefinition. To distinguish a quick action from a flow with the same API name, we prepend "QuickAction" to the API name of every quick action.

### ActionType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Required in Lightning Flow for Service implementations that use version 46.0 or later of the API. The type of action. For versions of the API prior to version 46.0, this field is set to Flow.
- **Possible values:**
  - **Flow** — Flow
  - **QuickAction** — QuickAction

### FlowDefinition

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Optional in Lightning Flow for Service implementations using version 42.0 or 43.0 of the API. An upgrade to Winter '19 or later, which uses API version 44.0 or later, copies FlowDefinition to ActionDefinition. For versions 42.0 and 43.0, this field is the API name of the flow that’s associated with the record.

### FlowInterviewId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Optional. The flow interview ID of the paused or completed flow. This field can’t be set in Process Builder.

This is a relationship field.
- **Relationship name:** FlowInterview
- **Relationship type:** relationship
- **Refers to:** [FlowInterview](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flowinterview.html)

### IsMandatory

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 44.0
- **Description:** Optional. Specifies whether the action is mandatory. The default value is false.
- **Default value:** false

  **note:** At runtime, we show a reminder when the user closes a mandatory flow without completing it. We don't show the reminder for quick actions.

### IsUiRemoveHidden

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 45.0
- **Description:** Optional. Specifies whether the ability to remove the action is hidden in the UI. The default value is false. If true, the UI hides the ability to remove the action. However, actions can still be deleted using the API.
- **Default value:** false

### Order

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The order of the action among all actions associated with this record.

### Pinned

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 43.0
- **Description:** Required. Specifies whether the action is pinned to the top or bottom of the component. If an action is pinned, users see the Remove option in the UI unless `IsUiRemoveHidden` is set to true. Possible values are:

- None (default)
- Top
- Bottom
- **Possible values:**
  - **None (default)** — None (default)
  - **Top** — Top
  - **Bottom** — Bottom

### RecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. Record associated with the action. In version 46.0 and above, we support most object types. To learn about supported objects, see the [Lightning Flow for Service Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.salesforce_guided_engagement.meta/salesforce_guided_engagement/guided_engagement_support.htm).

This is a relationship field.
- **Relationship name:** Record
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Address](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-address.html), [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html), AssetAccountParticipant, AssetContactParticipant, [AssetDowntimePeriod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetdowntimeperiod.html), [AssetRelationship](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetrelationship.html), [AssignedResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assignedresource.html), [AssociatedLocation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-associatedlocation.html), [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html), [CampaignMember](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaignmember.html), CarePgmEnrolleeWkOrdStep, CarePreauth, CarePreauthItem, [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html), CaseProceeding, [ChangeRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-changerequest.html), Claim, ClaimCoverage, ClaimCoveragePaymentDetail, ClaimItem, ClinicalServiceRequest, [CollaborationGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-collaborationgroup.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [ContactRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactrequest.html), [Contract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.html), [ContractLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contractlineitem.html), CoverageBenefit, CoverageBenefitItem, CustomEntityDataTemplate, EngagementInteraction, [EnhancedLetterhead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-enhancedletterhead.html), [Entitlement](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-entitlement.html), [Incident](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-incident.html), InsurancePolicy, [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [LiveChatTranscript](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-livechattranscript.html), [Location](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-location.html), LoyaltyProgramMember, [MaintenanceAsset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-maintenanceasset.html), [MaintenancePlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-maintenanceplan.html), MemberPlan, [MessagingSession](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-messagingsession.html), [OperatingHours](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-operatinghours.html), [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html), [OrderSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordersummary.html), PgmRebateTypBnftMapping, PlanBenefit, PlanBenefitItem, [Pricebook2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pricebook2.html), [PricebookEntry](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pricebookentry.html), [Problem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-problem.html), [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html), [ProductConsumed](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productconsumed.html), [ProductItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productitem.html), [ProductItemTransaction](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productitemtransaction.html), [ProductRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrequest.html), [ProductRequestLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrequestlineitem.html), [ProductRequired](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrequired.html), [ProductTransfer](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-producttransfer.html), ProgramRebateTypPayoutSrc, [ProgramRebateType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-programrebatetype.html), ProgramRebateTypeBenefit, ProgramRebateTypeFilter, ProgramRebateTypePayout, PurchaserPlan, PurchaserPlanAssn, [Quote](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quote.html), [QuoteLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quotelineitem.html), RebateClaim, RebateClaimAdjustment, RebateMemberAggregateItem, RebateMemberClaimAggregate, RebateMemberProductAggregate, RebatePartnerSpecialPrcTrm, RebatePayment, RebatePayoutAdjustment, RebateProgram, RebateProgramMember, RebateProgramMemberPayout, RebateProgramPayoutPeriod, RebatePtnrSpclPrcTrmBnft, ResidentialLoanApplication, [ResourceAbsence](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-resourceabsence.html), [ResourcePreference](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-resourcepreference.html), [ReturnOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorder.html), [ReturnOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorderlineitem.html), [Scorecard](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-scorecard.html), [ServiceAppointment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceappointment.html), [ServiceContract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecontract.html), [ServiceCrew](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecrew.html), [ServiceCrewMember](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecrewmember.html), [ServiceResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresource.html), [ServiceResourceSkill](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresourceskill.html), [ServiceTerritory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritory.html), [ServiceTerritoryLocation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritorylocation.html), [ServiceTerritoryMember](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceterritorymember.html), [Shipment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-shipment.html), [SkillRequirement](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-skillrequirement.html), [SocialPersona](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-socialpersona.html), [SocialPost](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-socialpost.html), Tenant, [TimeSheet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-timesheet.html), [TimeSheetEntry](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-timesheetentry.html), [TimeSlot](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-timeslot.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html), Vehicle, VehicleDefinition, Visit, [VoiceCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecall.html), [WorkCapacityLimit](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workcapacitylimit.html), [WorkCapacityUsage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workcapacityusage.html), [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html), [WorkOrderLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorderlineitem.html), [WorkType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-worktype.html), [WorkTypeGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-worktypegroup.html)

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Required. The current state of the action. Paused and unlinked statuses do not apply to quick actions. This field can’t be set in Process Builder.
- **Possible values:**
  - **New** — New
  - **Paused** — Paused
  - **Complete** — Complete
  - **Started** — Started
  - **Unlinked** — Unlinked — The action was unlinked because the flow was paused and the current record for the flow interview changed.

## Usage

The RecordAction object works with the Actions & Recommendations component in Lightning Experience. Although this junction object can be used to create relationships between records and actions in Salesforce Classic, those relationships can’t be displayed in Salesforce Classic.

**note:** API version 44.0 added a field, ActionDefinition, so that a RecordAction in future releases can support other types of actions in addition to flows. API version 44.0 and later maintain the FlowDefinition field to support processes that reference this field in earlier API versions. Upgrading an org to Winter '19 or later, which uses API version 44.0 or later, copies the FlowDefinition field to the ActionDefinition field. FlowDefinition will be deprecated in a future release, so use ActionDefinition instead.

When an action is deleted that’s referenced in an ActionDefinition or FlowDefinition, the RecordAction object is deleted. RecordAction objects are also deleted when the associated parent record is deleted, or when a flow is paused and the current record context has changed. When an action is completed, the associated RecordAction object is also deleted.

Deleted RecordActions are removed from the list when the page is refreshed.

For more information about the Actions & Recommendations component and how it works with RecordActions, see the *[Lightning Flow for Service Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.salesforce_guided_engagement.meta/salesforce_guided_engagement/salesforce_guided_engagement.htm)*.

## Java Example

Here’s an example of how to associate flows to a record using the RecordAction object.

```
public void associateNewCustomerFlowWithAccount(Account a) {
   try {
      RecordAction newRecordAction = new RecordAction();
      newRecordAction.setRecordId(a.getId());
      newRecordAction.setActionDefinition(“New_Customer_Flow”);
      newRecordAction.setOrder(1);

      SaveResult[] results = connection
            .create(new SObject[] { newRecordAction });
   } catch (ConnectionException ce) {
      ce.printStackTrace();
   }
}
```

## Data Model

![The RecordAction data model.](https://developer.salesforce.com/docs/platform/object-reference/references/images/Sforce_record_action.png)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [RecordActionHistory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-recordactionhistory.md)

