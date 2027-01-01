---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 729521dd299a4f9f83aa4b7b4739723e8e78b205cfbb6b1d0080f768abb7046d
title: Customize FlexCard-Based Claim 360 Using Data Mappers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_customize_flexcardbased_claim_360_using_datamappers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_customize_flexcardbased_claim_360_using_datamappers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccdb51e3e81a654ef26a6e4ca73753ee3350c1f87a24e89ae55535bcd024033f
description: If you want to include policy and claim details from a third-party system, get your developer to create an Apex class that makes the data available to FlexCard-based Claim 360. Then, customize the Omnistudio Data Mappers to reference the Apex class.
products:
  - Insurance
release: "264"
---
# Customize FlexCard-Based Claim 360 Using Data Mappers

If you want to include policy and claim details from a third-party system, get your developer to create an Apex class that makes the data available to FlexCard-based Claim 360. Then, customize the Omnistudio Data Mappers to reference the Apex class.

You can customize these Data Mappers as needed:

- InsuranceFSCISEDismissAlert
- InsuranceFSCISEGetPaginatedClaimsForHousehold
- InsuranceFSCISEGetPaginatedClaimsForNonHousehold
- InsuranceFSCISEReadClaimHouseholdKPI
- InsuranceFSCISEReadClaimHouseholdType
- InsuranceFSCISEReadHouseholdTypesForFlyout
- InsuranceFSCISEReadClaimItemsByClaimId
- InsuranceFSCISEReadClaimNonHouseholdKPI
- InsuranceFSCISEReadClaimNonHouseholdSearch
- InsuranceFSCISEReadClaimNonHouseholdType
- InsuranceFSCISEReadClaimNonHouseholdTypesForFlyout
- InsuranceFSCISEReadClaimsByInsuredId
- InsuranceFSCISEReadCoveragesByClaimId
- InsuranceFSCISEReadHouseholdAccClaimSearch
- InsuranceFSCISEReadHouseholdClaimsByInsuredId
- InsuranceFSCISEReadParticipantsByClaimId
- InsuranceFSCISEReadPaymentSummaryByClaimId
- InsuranceFSCISEReadRecordAlertsByClaimId
- InsuranceFSCISESnoozeAlerts

To customize a Data Mapper:

1. In the OmniStudio app, from the navigation bar, select **Omnistudio Data Mappers**.
2. Select the Data Mapper that you want to customize.