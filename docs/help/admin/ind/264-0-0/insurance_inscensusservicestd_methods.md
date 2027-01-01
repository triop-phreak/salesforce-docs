---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a2c948c81ea40a72955af36feeb7370fc9b53dcb112682b961be310efbf7a9f
title: InsCensusServiceStd Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_inscensusservicestd_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc84e1ef57e21a628d3e510eb0e5e282238a8bbf0dd82f376b9f283db4f030c4
description: These are the available InsCensusServiceStd methods.
products:
  - Insurance
release: "264"
---
# InsCensusServiceStd Methods

These are the available InsCensusServiceStd methods.

- **[InsCensusServiceStd:addMembers](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__addmembers.htm&release=264.0.0&type=5)**  
    Use this service to add group census members to a group census using an input JSON.
- **[InsCensusServiceStd:addPlanSelections](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__addplanselections.htm&release=264.0.0&type=5)**  
    Use this service to create `GroupCensusMemberPlan` records for existing `GroupCensusMember` records. It uses the `ContractGroupPlans` specified in the input JSON for adding plans to each `GroupCensusMember`. The service also accepts optional coverages per member such that primary members and dependents can be enrolled into different coverages under the same plan.
- **[InsCensusServiceStd:createContacts](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__createcontacts.htm&release=264.0.0&type=5)**  
    Use this service to create Contacts for census members.
- **[InsCensusServiceStd:createUpdateAccounts](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__createaccounts.htm&release=264.0.0&type=5)**  
    Use this service to create Person Accounts for the members in the given census. It also updates the existing person accounts using the `duplicateKeys` parameter.
- **[InsCensusServiceStd:deleteAllMembers](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestddeleteallmembers.htm&release=264.0.0&type=5)**  
    Use this service to delete all group census members of the group census passed as input into the service. This service supports small and medium groups with a maximum of 1,000 members (including primary members and dependents). The maximum number of records an org can have in the Group Census Member entity is 150,000.
- **[InsCensusServiceStd:deleteMembers](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__deletemembers.htm&release=264.0.0&type=5)**  
    Use this service to delete the group census members.
- **[InsCensusServiceStd:deleteMembersWithPlans](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__deletememberswithplans.htm&release=264.0.0&type=5)**  
    Use this service to delete the group census members and the associated plans.
- **[InsCensusServiceStd:findAccounts](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestdfindaccounts.htm&release=264.0.0&type=5)**  
    Search for existing person accounts by first name, last name, and email, or by a search key and group account.
- **[InsCensusServiceStd:findContacts](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestdfindcontacts.htm&release=264.0.0&type=5)**  
    Search for existing contacts by first name, last name, and email, or by a search key and group account.
- **[InsCensusServiceStd:getFields](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__getfields.htm&release=264.0.0&type=5)**  
    Use this service to retrieve field definitions and field API names for group census members and group census member plans.
- **[InsCensusServiceStd:getMembers](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__getmembers.htm&release=264.0.0&type=5)**  
    Use this service to retrieve the members of a census from the `GroupCensusMember`. It also retrieves the headers based on the `fieldsetName`.
- **[InsCensusServiceStd:getMembersWithPlans](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__getmemberswithplans.htm&release=264.0.0&type=5)**  
    Use this service to retrieve the list of census members for a given `censusId`. Corresponding to these census members, the service retrieves the `ContractGroupPlanIds` from `GroupCensusMemberPlan`. The service also retrieves headers based on the `fieldsetName` and `planFieldsetName`.
- **[InsCensusServiceStd:setCensusRatingFacts](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__setcensusratingfacts.htm&release=264.0.0&type=5)**  
    Use this service to set `AttributeSelectedValues` on the `GroupCensus` record based on the rating fact passed to the service.
- **[InsCensusServiceStd:setMemberRatingFacts](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__setmemberratingfacts.htm&release=264.0.0&type=5)**  
    Use this service to set `AttributeSelectedValues` on the `GroupCensusMember` records based on the rating fact passed to the service.
- **[InsCensusServiceStd:updateMembers](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__updatemembers.htm&release=264.0.0&type=5)**  
    Use this service to update the values of existing members in a census.
- **[InsCensusServiceStd:updateMembersWithPlans](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__updatememberswithplans.htm&release=264.0.0&type=5)**  
    Use this service to populate a group census with primary members, their dependents, and their pre-enrolled plan. This service updates existing _`GroupCensusMember`_ by `memberKey` and creates _`GroupCensusMemberPlan`_ records for existing _`GroupCensusMember`_ records. It uses the _`ContractGroupPlans`_ specified in the input JSON to update plans for each _`GroupCensusMember`_.