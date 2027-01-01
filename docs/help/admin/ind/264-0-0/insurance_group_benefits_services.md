---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfcda2cdac3b95623a50a4adc1bc43dd14d3322eeac90b21ad031563ac640361
title: Group Benefits Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_services.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_services.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 540a9764eba6d7aa0cfcec77ea63d43faf2e765146d0964e9c1913cefff15aaa
description: Services are methods of Apex classes that carry out common actions for insurance companies and health plans. Learn about the services typically used in the end-to-end business processes for Group Benefits.
products:
  - Insurance
release: "264"
---
# Group Benefits Services

Services are methods of Apex classes that carry out common actions for insurance companies and health plans. Learn about the services typically used in the end-to-end business processes for Group Benefits.

## Quoting

 
| Service Class:Method | Description |
| --- | --- |
| [InsCensusServiceStd:addMembers](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__addmembers.htm&language=en_US) | Adds group census members to a group census |
| [InsCensusServiceStd:addPlanSelections](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__addplanselections.htm&language=en_US) | Creates group census member plan records for existing group census members |
| [InsCensusServiceStd:createContacts](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__createcontacts.htm&language=en_US) | Creates contact records for group census members |
| [InsCensusServiceStd:createUpdateAccounts](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__createaccounts.htm&language=en_US) | Creates and updates person account records for group census members |
| [InsCensusServiceStd:deleteAllMembers](https://help.salesforce.com/s/articleView?id=ind.Insurance_InsCensusServiceStddeleteAllMembers.htm&language=en_US) | Deletes primary members, dependents, and associated plans from a group census |
| [InsCensusServiceStd:deleteMembers](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__deletemembers.htm&language=en_US) | Deletes primary members and dependents from a group census |
| [InsCensusServiceStd:deleteMembersWithPlans](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__deletememberswithplans.htm&language=en_US) | Deletes only the primary members and dependents who are associated with plans from a group census |
| [InsCensusServiceStd:findAccounts](https://help.salesforce.com/s/articleView?id=ind.Insurance_InsCensusServiceStdfindAccounts.htm&language=en_US) | Searches for existing person accounts |
| [InsCensusServiceStd:findContacts](https://help.salesforce.com/s/articleView?id=ind.Insurance_InsCensusServiceStdfindContacts.htm&language=en_US) | Searches for existing contacts |
| [InsCensusServiceStd:getFields](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__getfields.htm&language=en_US) | Retrieves field definitions and field API names for group census members and group census member plans |
| [InsCensusServiceStd:getMembers](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__getmembers.htm&language=en_US) | Retrieves the list of census members and group census member fields and headers from ​group census member​​ records |
| [InsCensusServiceStd:getMembersWithPlans](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__getmemberswithplans.htm&language=en_US) | Retrieves the list of census members for a given census |
| [InsCensusServiceStd:setCensusRatingFacts](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__setcensusratingfacts.htm&language=en_US) | Sets selected attributes on the group census record based on a specified rating fact |
| [InsCensusServiceStd:setMemberRatingFacts](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__setmemberratingfacts.htm&language=en_US) | Sets selected attributes on the group census member records based on a specified rating fact |
| [InsCensusServiceStd:updateMembers](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__updatemembers.htm&language=en_US) | Updates member data in a census |
| [InsCensusServiceStd:updateMembersWithPlans](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__updatememberswithplans.htm&language=en_US) | Adds primary members, their dependents, and their pre-enrolled plan to a group census |

## Contracts

 
|   |   |
| --- | --- |
| [InsContractServiceStd:createUpdateContract](https://help.salesforce.com/s/articleView?id=ind.insurance_inscontractservicestd__createupdatecontract.htm&language=en_US) | Creates or updates a contract for the given quote |

## Enrollment

 
|   |   |
| --- | --- |
| [InsEnrollmentServiceStd:enrollFamily](https://help.salesforce.com/s/articleView?id=ind.insurance_InsEnrollmentServiceStd_enrollFamily.htm&language=en_US) | Enrolls a primary member and associated dependents into a group plan with selected coverages |
| [InsEnrollmentServiceStd:enrollMembers](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestd__enrollmembers.htm&language=en_US) | Enrolls group census members into selected small and medium group plans |
| [InsEnrollmentServiceStd:enrollMembersAsync](https://help.salesforce.com/s/articleView?id=ind.Insurance_InsEnrollmentServiceStdenrollMembersAsync.htm&language=en_US) | Enrolls group census members into selected large group plans asynchronously |
| [InsEnrollmentServiceStd:enrollNewHires](https://help.salesforce.com/s/articleView?id=ind.Insurance_InsEnrollmentServiceStdenrollNewHires.htm&language=en_US) | Enrolls new group census members into selected plans in the middle of a contract term |
| [InsEnrollmentServiceStd:enrollPlans](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestd__enrollplans.htm&language=en_US) | Creates insurance policy records for a census group member's selected plans |
| [InsEnrollmentServiceStd:getMemberEnrollments](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicegetmemberenrollmentsstd_632876.htm&language=en_US) | Retrieves enrolled plans for a group census member and their dependents |
| [InsEnrollmentServiceStd:getPolicyDetails](https://help.salesforce.com/s/articleView?id=ind.Insurance_InsEnrollmentServiceStdgetPolicyDetails.htm&language=en_US) | Retrieves insurance policy records for primary group census members |
| [InsEnrollmentServiceStd:getRatedGroupProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_insEnrollmentServiceStd_getRatedGroupproducts.htm&language=en_US) | Calculates the price of a root plan with coverages for a family, accounting for the employee contribution, the employer contribution, and proration for new hires |