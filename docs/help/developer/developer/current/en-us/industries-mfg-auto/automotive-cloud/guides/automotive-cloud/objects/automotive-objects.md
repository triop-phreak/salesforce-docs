---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40dc9c92db8e76022e10f0d106b9af9eeda599ff38eceff5ac6a38e994b4f40e
title: Automotive Cloud Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/objects/automotive-objects.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/automotive-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 131add5ac369c190f0165b08345ae79fd148b7e0e2f4e01f455ffadc755f2c19
products:
  - Automotive
---

# Automotive Cloud Standard Objects

Automotive Cloud data model provides objects and fields to manage vehicles, customers, stakeholders, and financial relationships for your automotive company. Both dealer groups and original equipment manufacturers (OEMs) can use Automotive Cloud for varied requirements. Use the Automotive Cloud objects to manage vehicle definitions and vehicles, track stakeholders, manage leads, and report sales of vehicles and parts. Automotive Cloud is available in Lightning Experience.

|Required Editions|
|-----------------|
|Available in: **Enterprise**, **Unlimited**, and **Developer** Editions.|

-   **[AccountAccountRelation](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-accountaccountrelation.md)**  


    Represents a relationship between accounts, such as a relationship between a dealer account and a household account. This object is available in API version 58.0 and later.

-   **[ActionableEventOrchestration](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-actionableeventorchestration.md)**  


    Represents the details of an actionable event and specifies how to orchestrate the processes. The record stores details such as the event type, subtype, and category, and the expression set and the context mappings related to an orchestration. This object is available in API version 63.0 and later.

-   **[ActionableEventSubtype](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-actionableeventsubtype.md)**  


    Represents the subtype of an external or internal event that's processed by the Actionable Event Orchestration framework to trigger different types of actions. This object is available in API version 62.0 and later.

-   **[ActionableEventType](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-actionableeventtype.md)**  


    Represents the type of an external or internal event that's processed by the Actionable Event Orchestration framework to trigger different types of actions. This object is available in API version 62.0 and later.

-   **[ActionableEventTypeDef](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-actionableeventtypedef.md)**  


    Represents the definition of an actionable event type so that the records can be migrated from one org to another. This object is available in API version 62.0 and later.

-   **[ActionableOrchResponseEvent](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-actionableorchresponseevent.md)**  


    Represents information about an internal or external event after actions are taken by the orchestration process and the response is recorded. This object is available in API version 62.0 and later.

-   **[ActionableOrchSourceEvent](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-actionableorchsourceevent.md)**  


    Represents information about an event on which actions are taken by the orchestration process. This object is available in API version 62.0 and later.

-   **[Appraisal](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-appraisal.md)**  


    Represents the appraisal for one or more items. This object is available in API version 63.0 and later.

-   **[AppraisalAdjustment](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-appraisaladjustment.md)**  


    Represents an adjustment for the appraisal or an appraisal item. This object is available in API version 63.0 and later.

-   **[AppraisalItem](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-appraisalitem.md)**  


    Represents an item that is appraised, such as a vehicle or an asset. This object is available in API version 63.0 and later.

-   **[AppraisalItemAddOn](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-appraisalitemaddon.md)**  


    Represents an add-on product, such as an accessory, that enhances or complements the appraised item. This object is available in API version 63.0 and later.

-   **[AppraisalItemProviderVal](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-appraisalitemproviderval.md)**  


    Represents a valuation of the item that is appraised. This object is available in API version 63.0 and later.

-   **[AssessmentIndicatorDefinition](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-assessmentindicatordefinition.md)**  


    Define parameters or metrics that act as markers of compliance for partner visit tasks. This object is available in Automotive Cloud in API version 56.0 and later.

-   **[AssetAccountParticipant](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-assetaccountparticipant.md)**  


    Represents a junction between the Asset and Account objects describing the association between a participating account and an asset. This object is available in API version 56.0 and later.

-   **[AssetContactParticipant](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-assetcontactparticipant.md)**  


    Represents a junction between the Asset and Contact objects describing the association between a participating contact and an asset. This object is available in API version 56.0 and later.

-   **[AssetLocation](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-assetlocation.md)**  


    Represents a sighting or location update that records where an asset was last seen or detected. This object is available in API version 68.0 and later.

-   **[AssetMilestone](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-assetmilestone.md)**  


    Represents the key events in the lifecycle of a vehicle asset, such as manufacturing, registration, or resale. This object is available in API version 56.0 and later.

-   **[AssetTitle](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-assettitle.md)**  


    Represents information that establishes the legal ownership of an asset or a vehicle. This object is available in API version 60.0 and later.

-   **[AssetTitleParty](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-assettitleparty.md)**  


    Represents the relationship between an account, a contact, or a user and an asset title. This object is available in API version 60.0 and later.

-   **[AssetWarranty](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-assetwarranty.md)**  


    Defines the warranty terms applicable to an asset along with any exclusions and extensions. This object is available in API version 56.0 and later.

-   **[Claim](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-claim.md)**  


    Represents a warranty Claim submitted by a partner to a manufacturer, or a supplier recovery claim submitted by the manufacturer to a supplier. This object is available in API version 58.0 and later.

-   **[ClaimCoverage](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-claimcoverage.md)**  


    Represents a causal part in a defective asset that requires repair or replacement. This object is available in API version 58.0 and later.

-   **[ClaimCoveragePaymentDetail](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-claimcoveragepaymentdetail.md)**  


    Represents the claim coverage amount that must be paid to a claimant for a part replaced or replaced or a labor service performed to rectify a causal part in a defective asset. This object is available in API version 58.0 and later.

-   **[ClaimItem](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-claimitem.md)**  


    Represents a defective asset that requires repair or replacement. This object is available in API version 58.0 and later.

-   **[ClaimParticipant](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-claimparticipant.md)**  


    A junction object that associates the Claim object with the Account object. This object represents the participants of a claim. This object is available in API version 58.0 and later.

-   **[Codeset](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-codeset.md)**  


    Represents various industry defined codes in the context of their systems and versions of those systems. This object is available in API version 58.0 and later.

-   **[CodesetRelationship](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-codesetrelationship.md)**  


    Represents a relationship between a codeset and its related codeset. For example, a labor code associated with a fault code. This object is available in API version 58.0 and later.

-   **[CollectionPlanMilestone](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-collectionplanmilestone.md)**  


    Represents a milestone in a collection plan, such as a right-to-cure notice or a notice of intent to repossess. This object is available in API version 68.0 and later.

-   **[ContactContactRelation](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-contactcontactrelation.md)**  


    Represents a relationship between contacts, such as two members in a household. This object is available in API version 57.0 and later.

-   **[DealerVehDefSearchableField](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-dealervehdefsearchablefield.md)**  


    Represents information about dealerships selling and, or, servicing vehicles for location-based searches. Helps customers find nearby dealer locations for vehicle-related purchases and services. This object is available in API version 65.0 and later.

-   **[FinancialAccount](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-financialaccount.md)**  


    Represents a financing option, such as an automotive loan or lease related to a customer. This object is available in API version 60.0 and later.

-   **[FinancialAccountAddress](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-financialaccountaddress.md)**  


    Represents an address related to a financial account. This object is available in API version 60.0 and later.

-   **[FinancialAccountBalance](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-financialaccountbalance.md)**  


    Represents the details about a financial account balance. This object is available in API version 60.0 and later.

-   **[FinancialAccountFee](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-financialaccountfee.md)**  


    Represents the charges levied on a financial account  This object is available in API version 60.0 and later.

-   **[FinancialAccountMilestone](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-financialaccountmilestone.md)**  


    Represents the events in the lifecycle of a financial account. This object is available in API version 60.0 and later.

-   **[FinancialAccountParty](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-financialaccountparty.md)**  


    Represents the relationship between an account or a contact and a financial account. This object is available in API version 60.0 and later.

-   **[FinancialAccountStatement](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-financialaccountstatement.md)**  


    Represents a periodic statement summary for a financial account. This object is available in API version 60.0 and later.

-   **[FinancialAccountTransaction](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-financialaccounttransaction.md)**  


    Represents a single transaction related to a loan or a lease. This object is available in API version 60.0 and later.

-   **[FinclAcctPtyFinclAsset](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-finclacctptyfinclasset.md)**  


    Represents the financial account associated with the financial asset for a specific account or contact. This object is available in API version 60.0 and later.

-   **[Fleet](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-fleet.md)**  


    Represents a group of assets or vehicles used in commercial or transport operations. This object is available in API version 59.0 and later.

-   **[FleetAsset](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-fleetasset.md)**  


    Represents the relationship between an asset or a vehicle and the fleet to which it belongs. This object is available in API version 59.0 and later.

-   **[FleetParticipant](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-fleetparticipant.md)**  


    Represents the relationship between a fleet and a participant, such as an account, a contact, or a user. This object is available in API version 59.0 and later.

-   **[GenericVisitTask](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-genericvisittask.md)**  


    Represents information about a task that can be performed during a visit. This object is available in Automotive Cloud in API version 56.0 and later.

-   **[GenericVisitTaskContext](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-genericvisittaskcontext.md)**  


    Represents the context or purpose for a generic visit task. This object is available in Automotive Cloud in API version 56.0 and later.

-   **[GnrcVstKeyPerformanceInd](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-gnrcvstkeyperformanceind.md)**  


    Represents the key performance indicators that can be recorded while performing a task during a visit. You can compare the expected and actual metric values with the key performance indicator records. This object is available in Automotive Cloud in API version 56.0 and later.

-   **[GnrcVstTaskContextRelation](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-gnrcvsttaskcontextrelation.md)**  


    Represents common attributes used for a visit task and a visit task context. This object is available in Automotive Cloud in API version 56.0 and later.

-   **[Holiday](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-holiday.md)**  


    Represents a period during which a service resource is unavailable for appointment scheduling. Recurring holidays are not supported in Automotive Cloud. This object is available in API version 58.0 and later.

-   **[LeadLineItem](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-leadlineitem.md)**  


    Represents items such as vehicles, accessories, and parts that a lead is interested in. This object is available in API version 56.0 and later.

-   **[LeadPreferredSeller](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-leadpreferredseller.md)**  


    Represents the relationship between a lead and the dealer account that the lead selects, or the relationship between a lead and the account that provides the lead. This object is available in API version 56.0 and later.

-   **[OpportunityPreferredSeller](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-opportunitypreferredseller.md)**  


    Represents the relationship between an opportunity and a dealer account, or the relationship between an opportunity and the account that provided the lead from which the opportunity was created. This object is available in API version 56.0 and later.

-   **[PartyCreditPrflFinclAcct](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-partycreditprflfinclacct.md)**  


    Represents information about financial accounts, such as a credit card, an auto loan, or a mortgage account, reported by a credit bureau. Helps lenders to review the details of a borrower's accounts, both active and inactive.  This object is available in API version 65.0 and later.

-   **[PartyCreditProfileAlert](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-partycreditprofilealert.md)**  


    Represents the alerts and triggers raised against a borrower's credit activities, such as sudden score changes, new accounts, and payment defaults. Aids in detecting fraud, identifying borrower errors, and facilitating verification processes. This object is available in API version 65.0 and later.

-   **[PartyCreditProfileInquiry](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-partycreditprofileinquiry.md)**  


    Represents the details of inquiries made by external organizations to access a borrower's credit report. Can influence a lender's opinion of a borrower's risk profile based on the type of credit inquiries received. This object is available in API version 65.0 and later.

-   **[PartyFinancialAsset](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-partyfinancialasset.md)**  


    Represents the financial assets owned by an account or a contact. This object is available in API version 60.0 and later.

-   **[PartyFinclAssetAddlOwner](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-partyfinclassetaddlowner.md)**  


    Represents an additional owner of a financial asset. This object is available in API version 60.0 and later.

-   **[PartyRelationshipGroup](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-partyrelationshipgroup.md)**  


    Represents a group of people living together such as a household, or a group of people affiliated with each other. This object is available in Automotive Cloud in API version 56.0 and later.

-   **[PartyRoleRelation](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-partyrolerelation.md)**  


    Represents information about the type of relationship between the participants in a group or household. This object is available in API version 58.0 and later.

-   **[ProductFaultCode](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-productfaultcode.md)**  


    Represents a relationship between a product or product family and the fault code. This object is available in API version 58.0 and later.

-   **[ProductLaborCode](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-productlaborcode.md)**  


    Represents a junction between the labor code that's applicable to a product or product family and the required standard effort. This object is available in API version 58.0 and later.

-   **[ProductSvcCampaignDef](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-productsvccampaigndef.md)**  


    Represents information about the product or part that is impacted in a product service campaign. Stores the granular details related to product faults, facilitating efficient execution of the product service campaign. This object is available in API version 65.0 and later.

-   **[ProductSvcCmpnDefProdtBtch](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-productsvccmpndefprodtbtch.md)**  


    Represents the production batch details for a product campaign definition item. This object is available in API version 65.0 and later.

-   **[ProductWarrantyTerm](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-productwarrantyterm.md)**  


    Defines the relationship between a product or product family and a warranty term. This object is available in API version 56.0 and later.

-   **[PtyCrPrflFinclAcctActvty](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-ptycrprflfinclacctactvty.md)**  


    Represents information about the payments made by a borrower reported by a credit bureau. Reveals a borrower's payment behavior on past debts, indicating timely, delayed, or skipped payments. This object is available in API version 65.0 and later.

-   **[RebateClaim](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-rebateclaim.md)**  


    Represents proof of sale of a vehicle submitted by a dealer in the form of a retail delivery report. This report can also be used for rebate payout calculations. This object is available in Automotive Cloud in API version 56.0 and later.

-   **[Repossession](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-repossession.md)**  


    Represents a repossession case that tracks the recovery of an asset from initial assignment to final disposition. This object is available in API version 68.0 and later.

-   **[RepossessionActivity](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-repossessionactivity.md)**  


    Represents an activity or event logged during a repossession, such as a site visit, phone call, or tow initiation. This object is available in API version 68.0 and later.

-   **[RepossessionItem](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-repossessionitem.md)**  


    Represents an individual asset targeted for recovery within a repossession case. This object is available in API version 68.0 and later.

-   **[RepossessionItemCost](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-repossessionitemcost.md)**  


    Represents a cost incurred for a repossession item, such as transportation, legal, storage, or repair charges. This object is available in API version 68.0 and later.

-   **[RepossessionItemCostDetail](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-repossessionitemcostdetail.md)**  


    Represents an individual line-item charge that makes up the total cost of a repossession item. This object is available in API version 68.0 and later.

-   **[RepossessionItemProcessingHold](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-repossessionitemprocessinghold.md)**  


    Represents a hold that pauses the recovery process for a repossession item due to legal or operational constraints. This object is available in API version 68.0 and later.

-   **[RepossessionItemUser](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-repossessionitemuser.md)**  


    Represents the assignment of a user to a repossession item for a vendor's recovery task. This object is available in API version 68.0 and later.

-   **[RepossessionItemVendor](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-repossessionitemvendor.md)**  


    Represents the assignment of a partner account to a repossession item for recovery work such as towing, storage, or transport. This object is available in API version 68.0 and later.

-   **[RepossessionNoticeLog](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-repossessionnoticelog.md)**  


    Represents a log entry that records a legal notice issued to a borrower during the repossession process. This object is available in API version 68.0 and later.

-   **[RepossessionNoticeRule](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-repossessionnoticerule.md)**  


    Represents a rule that defines the legal notice requirements for a repossession scenario in a given jurisdiction. This object is available in API version 68.0 and later.

-   **[SellerProduct](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-sellerproduct.md)**  


    Represents information about the products associated with a seller. Provides insight into product availability, production details, and the seller's role for the product, such as for sales or for service. This object is available in API version 65.0 and later.

-   **[ServiceAppointment](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-serviceappointment.md)**  


    Represents a service appointment booked through Automotive Scheduler, for test drives or vehicle services. This object is available in API version 58.0 and later.

-   **[ServiceResourceSkill](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-serviceresourceskill.md)**  


    Represents the association between a skill and a service resource. This object is available in API version 58.0 and later.

-   **[ServiceTerritory](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-serviceterritory.md)**  


    Represents a dealer location where service resources are located and service appointments are performed. This object is available in API version 58.0 and later.

-   **[ServiceTerritoryMember](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-serviceterritorymember.md)**  


    Represents a service resource who can be assigned to an appointment in a service territory. This object is available in API version 58.0 and later.

-   **[Skill](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-skill.md)**  


    Represents a skill that service resources have. For technician type service resources, the skill represents their area of expertise. For asset type service resources, the skill must be specified as Test Drive. This object is available in API version 59.0 and later.

-   **[SkillRequirement](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-skillrequirement.md)**  


    Represents a skill that is required to complete a particular work type. This object is available in API version 58.0 and later.

-   **[TelemetryActionDefinition](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-telemetryactiondefinition.md)**  


    Represents the action taken on a telemetry signal sent from a connected asset or vehicle, such as getting the current status of a vehicle or its component, or sending a request to perform a remote action on the vehicle or its component. This object is available in API version 65.0 and later.

-   **[TelemetryActionDefStep](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-telemetryactiondefstep.md)**  


    Represents a step in the action for a telemetry signal definition. This object is available in API version 65.0 and later.

-   **[TelemetryActionRelatedProcess](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-telemetryactionrelatedprocess.md)**  


    Represents the relationship between a telemetry action and a process triggered by the action such as a service catalog item definition or a product. This object is available in API version 65.0 and later.

-   **[TelemetryActnDefStepAttr](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-telemetryactndefstepattr.md)**  


    Represents the attributes of a telemetry action definition step. This object is available in API version 65.0 and later.

-   **[TelemetryDefinition](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-telemetrydefinition.md)**  


    Represents the definition of the structure of a telemetry signal sent from a connected asset or vehicle. This object is available in API version 65.0 and later.

-   **[TelemetryDefinitionVersion](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-telemetrydefinitionversion.md)**  


    Represents a version of the structure of a telemetry signal sent from a connected asset or vehicle. This object is available in API version 65.0 and later.

-   **[TimeSlot](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-timeslot.md)**  


    Represents a period of time on a specified day of the week during which an appointment can be scheduled. This object is available in API version 58.0 and later.

-   **[TransactionJournal](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-transactionjournal.md)**  


    Represents proof of sale of parts and accessories submitted by a dealer to the vehicle manufacturer. This report can also be used for rebate payout calculations. This object is available in Automotive Cloud in API version 56.0 and later.

-   **[Vehicle](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-vehicle.md)**  


    Represents information about a vehicle. This object is available in API version 56.0 and later.

-   **[VehicleDefinition](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-vehicledefinition.md)**  


    Represents information about a typical vehicle model. This object is available in API version 56.0 and later.

-   **[VehDefSearchableField](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-vehdefsearchablefield.md)**  


    Represents multiple fields from objects such as Product, Price Book, and Vehicle Definition, that are used to search a vehicle's model specifications in vehicle and asset lending. This object is available in API version 63.0 and later.

-   **[VehicleSearchableField](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-vehiclesearchablefield.md)**  


    Represents a common dataset including multiple fields and values from multiple objects and is used as the basis for inventory search related to vehicles. This object is available in API version 58.0 and later.

-   **[Visit](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-visit.md)**  


    Represents information about a visit that a manager schedules for a field rep to perform, usually at dealer locations. This object is available in Automotive Cloud in API version 56.0 and later.

-   **[WarrantyTerm](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-warrantyterm.md)**  


    Represents warranty terms defining the labor, parts, and expenses covered, along with any exchange options, provided to rectify issues with products. This object is available in Manufacturing Cloud in API version 55.0 and later.

-   **[WarrantyTermCoverage](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-warrantytermcoverage.md)**  


    Represents a junction between the warranty term coverage and a product or codeset, such as the repair code or labor code. This object is available in API version 58.0 and later.

-   **[WorkType](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-worktype.md)**  


    Represents a type of work to be performed for a dealer location. Work types are templates that associate a work group to a service territory. This object is available in API version 58.0 and later.

-   **[WorkTypeGroup](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-worktypegroup.md)**  


    Represents a grouping of work types used to categorize types of available appointments. This object is available in API version 58.0 and later.

-   **[WorkTypeGroupMember](https://developer.salesforce.com/docs/industries/automotive-cloud/sforce-api-objects-worktypegroupmember.md)**  


    Represents the relationship between a work type and the work type group it belongs to. This object is available in API version 58.0 and later.


**See Also**  


-   [*Salesforce Help*: Automotive Cloud Data Model](https://help.salesforce.com/s/articleView?id=ind.auto_data_model.htm&type=5)

