---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3cafb3406f5b50ec7abba5068f912b704d75bca15583f4d60b0b1073e23ff42
title: New Connect in Apex Methods in Group Benefits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_ins_group_benefits_connect_in_apex_classes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_ins_group_benefits_connect_in_apex_classes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1daf3e86410f20e0bb649156b88fdb9e4b701e197cd8fe8e7bb62e515a97fff4
description: Use these new Connect in Apex methods to clone and map group census data, issue, endorse, and renew contracts from quotes, and generate or refresh census members.
products:
  - Cross Cloud
release: "264"
---
# New Connect in Apex Methods in Group Benefits

Use these new Connect in Apex methods to clone and map group census data, issue, endorse, and renew contracts from quotes, and generate or refresh census members.

These new methods are added to the existing `ConnectApi.InsuranceGroupBenefitsFamily` class.

Add group census members and their insurance plans to a group census in a single request

Use the `addMembersWithPlans(membersWithPlansInputRepresentation, censusId)` method.

New Input class: `ConnectApi.MembersWithPlansInputRepresentation`

New Output class: `ConnectApi.MembersWithPlansRepresentation`

Clone a group census and its member and plan hierarchy

Use the `deepCloneGroupCensus(groupCensusDeepCloneInputRepresentation, censusId)` method.

New Input class: `ConnectApi.GroupCensusDeepCloneInputRepresentation`

New Output class: `ConnectApi.GroupCensusDeepCloneRepresentation`

Map group census fields to quote or contract records

Use the `mapCensusFields(censusId, groupCensusFieldMappingInputRepresentation)` method.

New Input class: `ConnectApi.GroupCensusFieldMappingInputRepresentation`

New Output class: `ConnectApi.GroupCensusFieldMappingRepresentation`

Apply mid-term contract adjustments to eligible member policies

Use the `postInsuranceGroupEndorsement(censusId, insuranceGroupEndorsementInputRepresentation)` method.

New Input class: `ConnectApi.InsuranceGroupEndorsementInputRepresentation`

New Output class: `ConnectApi.InsuranceGroupEndorsementRepresentation`

Renew insurance policies of group census members for a contract renewal

Use the `postInsuranceGroupRenewal(censusId, insuranceGroupRenewalInputRepresentation)` method.

New Input class: `ConnectApi.InsuranceGroupRenewalInputRepresentation`

New Output class: `ConnectApi.InsuranceGroupRenewalRepresentation`

Issue a group benefits contract from a quote

Use the `postInsuranceIssueContract(issueContractInputParam)` method.

New Input class: `ConnectApi.InsuranceIssueContractInputRepresentation`

New Output class: `ConnectApi.InsuranceIssueContractRepresentation`

Create an endorsed contract version from a quote

Use the `postInsuranceContractEndorse(contractEndorseInputParam)` method.

New Input class: `ConnectApi.InsuranceContractEndorseInputRepresentation`

New Output class: `ConnectApi.InsuranceContractEndorseRepresentation`

Create a renewed-term contract from a quote

Use the `postInsuranceContractRenewal(contractRenewalInputParam)` method.

New Input class: `ConnectApi.InsuranceContractRenewalInputRepresentation`

New Output class: `ConnectApi.InsuranceContractRenewalRepresentation`

Generate a group census from the policies on a contract

Use the `postInsuranceCreateCensus(createCensusInputParam, contractId)` method.

New Input class: `ConnectApi.InsuranceGenerateCensusInputRepresentation`

New Output class: `ConnectApi.InsuranceGenerateCensusRepresentation`

Update a group census from policy enrollments and endorsements on a contract

Use the `patchInsuranceUpdateCensus(updateCensusInputParam, contractId)` method.

New Input class: `ConnectApi.InsuranceRefreshCensusInputRepresentation`

New Output class: `ConnectApi.InsuranceRefreshCensusRepresentation`

Generate or update group census members from policy information on a contract

Use the `postInsuranceGenerateRefreshCensusMembers(generateRefreshCensusMembersInputParam, contractId)` method.

New Input class: `ConnectApi.InsuranceGenerateRefreshCensusMembersInputRep`

New Output class: `ConnectApi.InsuranceGenerateRefreshCensusMembersRep`