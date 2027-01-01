---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2053523a23f6bf39934e18f425733a99ce562a2607d40d270973548a911704b
title: New and Changed Objects in Agentforce Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_psc_new_changed_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_psc_new_changed_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22a8e437f3bfe4b9a7b45d079ee782674e2bdd4962435064353920730b058c5d
description: Do more with the new and changed Agentforce Public Sector objects.
products:
  - Cross Cloud
release: "264"
---
# New and Changed Objects in Agentforce Public Sector

Do more with the new and changed Agentforce Public Sector objects.

## Benefit Management

Associate a code set with a business license.

Use the new BusinessLicenseCodeSet object.

Indicate the benefit items assigned to a beneficiary.

Use the new BnftAsgntBnftItemCode object.

Store the date when a benefit is assigned to an enrollee.

Use the new AssignmentDate field on the BenefitAssignment object.

Specify the reason for terminating a benefit assignment.

Use the new TerminationReason field on the BenefitAssignment object.

Store the date when a benefit termination notice is delivered.

Use the new TerminationNotificationDate field on the BenefitAssignment object.

Specify the method used to determine enrollee eligibility for a benefit.

Use the new EligibilityDeterminationMethod field on the BenefitAssignment object.

Add a summary to a benefit assignment.

Use the new BenefitAssignmentSummary field on the BenefitAssignment object.

Tag a benefit assignment with keywords.

Use the new BenefitAssignmentKeywords field on the BenefitAssignment object.

Specify the method for benefit disbursement.

Use the new DisbursementMethod field on the BenefitDisbursement object.

Specify the preferred communication method for an applicant.

Use the new PreferredCommunicationMethod field on the PartyProfile object.

Specify the ethnicity of an applicant.

Use the new Ethnicity field on the PartyProfile object.

Specify the housing type of a party relationship group.

Use the new HousingType field on the PartyRelationshipGroup object.

The ApplicationFormTemplateId field on the IndividualApplication object is removed.

This field is no longer available.

## Outbound Payments

Associate a provider with an authorized product or service that they offer or deliver.

Use the new AuthorizedProductDelivery object.

Track an individual delivery activity linked to a single authorized product delivery.

Use the new AuthorizedProductDeliveryDetail object.

Link a benefit to the product authorized for delivery.

Use the new BenefitProduct object.

Store the date and time when a claim ends.

Use the new EndDate field on the ClaimItem object.

Associate a healthcare provider with a claim item.

Use the new Provider field on the ClaimItem object.

Specify the quantity for a claim item.

Use the new Quantity field on the ClaimItem object.

Specify the date and time when a claim starts.

Use the new StartDate field on the ClaimItem object.

Specify the unit of measure for a claim item.

Use the new UnitofMeasureId field on the ClaimItem object.

Specify a provider's association with a specific product that the provider is authorized to offer or deliver.

Use the new ProviderProduct object.

Specify an authorization for a provider to deliver a specific quantity of a product or service within a defined date range.

Use the new ProviderProductAuthorization object.

## Tax and Revenue Management

Enable Tax and Revenue Management features for your organization

Use the new PreferencesPublicSectorTaxRevEnabled field on the Organization object.

## Talent Recruitment Management

Specify the date and time when leads were last generated for a recruitment posting.

Use the new LastLeadsGenerationDate field on the RecruitmentPosting object.

#### See Also

- [_Salesforce Developer Guide_: Public Sector Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/api_psc_overview.htm)