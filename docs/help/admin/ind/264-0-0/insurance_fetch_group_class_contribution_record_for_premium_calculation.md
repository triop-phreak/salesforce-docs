---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c463cb1c5bc1e5f635453edc0cfc9637cc64c56c510648226577ab9178a7a8d
title: Fetch Group Class Contribution Records for Premium Calculation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_fetch_group_class_contribution_record_for_premium_calculation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_fetch_group_class_contribution_record_for_premium_calculation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1851d990d90617ed139a0e4278c05a236f3d2ac8bcfcd2d7e6652c798e3b9268
description: During enrollment, fetch all the valid group class contribution records for the group class associated with each member.
products:
  - Insurance
release: "264"
---
# Fetch Group Class Contribution Records for Premium Calculation

During enrollment, fetch all the valid group class contribution records for the group class associated with each member.

Valid records are group class contributions with a start date on or before the contract start date, an end date on or after the contract end date, and a type that's not blank or null.

The logic used to select the group class contribution record from the fetched list to calculate premium for a specific census member and plan combination are described in the later sections. For each of the below mentioned cases, if there are multiple group class contribution records, the most recently modified group class contribution record is picked up to calculate premium.

## With Member Level Premium For Subscriber

- `ContractGroupPlanID` + `MemberType` = `Subscriber`
- `ContractGroupPlanID`
- `ProductID` + `MemberType` = `Subscriber`
- `ProductID`
- `ProductCategory` \+ `MemberType` = `Subscriber`
- `ProductCategory`

## With Member Level Premium for Dependent

- `ContractGroupPlanID` \+ `MemberType` = `Dependent`
- `ContractGroupPlanID` + `MemberType` = `Subscriber`
- `ContractGroupPlanID`
- `ProductID` + `MemberType` \= `Dependent`
- `ProductID` \+ `MemberType` = `Subscriber`
- `ProductID`
- `ProductCategory` + `MemberType` = `Dependen`t
- `ProductCategory` + `MemberType` = `Subscriber`
- `ProductCategory`

## Without Member Level Premium for Primary and Dependent

- `ContractGroupPlanID` + `MemberType` = `Subscriber`
- `ContractGroupPlanID`
- `ProductID` + `MemberType` = `Subscriber`
- `ProductID`
- `ProductCategory` + `MemberType` = `Subscriber`
- `ProductCategory`