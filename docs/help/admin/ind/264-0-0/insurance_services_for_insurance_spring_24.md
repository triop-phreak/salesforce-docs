---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a03a7f0fd49170758eb79a7ee2b5670776e7ff36b67a639c6730dda4941f3e5
title: Services for Insurance Spring '24
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_services_for_insurance_spring_24.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_services_for_insurance_spring_24.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44bf5251eaa4f49f0436b10d9df7c5eeacc123c45f1392132c365430bd8f2434
description: Explore new services and updates to existing services in Spring '24.
products:
  - Insurance
release: "264"
---
# Services for Insurance Spring '24

Explore new services and updates to existing services in Spring '24.

## New Services

- [InsAsyncBulkService:getRequestStatusById](https://help.salesforce.com/s/articleView?id=ind.insurance_insasyncbulkservice_getrequeststatusbyid.htm&release=264.0.0&type=5 "Use this service to get the status of the async bulk request and its details associated with the request.")
    
    Use this service to get the status of the async bulk request and its details associated with the request.
- [InsAsyncBulkService:getRequestStatusByUser](https://help.salesforce.com/s/articleView?id=ind.insurance_insasyncbulkservice_getrequeststatusbyuser.htm&release=264.0.0&type=5 "Use this service to get the status of async bulk requests and information about the associated async request items.")
    
    Use this service to get the status of async bulk requests and information about the associated async request items.
- [InsEnrollmentServiceStd:enrollFamily](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestd_enrollfamily.htm&release=264.0.0&type=5 "​Use this service to enroll one family within one root plan that includes a primary member and associated dependents with coverages.")
    
    ​Use this service to enroll one family within one root plan that includes a primary member and associated dependents with coverages.
- [InsEnrollmentServiceStd:getRatedGroupProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestd_getratedgroupproducts.htm&release=264.0.0&type=5 "Use this service to calculate price to opt for a root plan with coverages for a family. The service also provides employee and employer contributions for a policy before enrollment, and supports proration for new hires.")
    
    Use this service to calculate price to opt for a root plan with coverages for a family. The service also provides employee and employer contributions for a policy before enrollment, and supports proration for new hires.
- [InsGroupClassService:getGroupClassesByContract](https://help.salesforce.com/s/articleView?id=ind.insurance_insgroupclassservice_getgroupclassesbycontract.htm&release=264.0.0&type=5 "​Use this service to get a list of eligible plans with the contractId that’s provided as input, and a list of eligible plans for the GroupclassId that’s provided as input.​")
    
    Use this service to get a list of eligible plans with the `contractId` that's provided as input, and a list of eligible plans for the GroupclassId that's provided as input.

## Updated Services

- [InsCensusServiceStd:deleteAllMembers](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestddeleteallmembers.htm&release=264.0.0&type=5 "Use this service to delete all group census members of the group census passed as input into the service. This service supports small and medium groups with a maximum of 1,000 members (including primary members and dependents). The maximum number of records an org can have in the Group Census Member entity is 150,000.")
    
    Use the new `batchSize` input option to set the size of the batch.
- [InsCensusServiceStd:getMembers](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__getmembers.htm&release=264.0.0&type=5 "Use this service to retrieve the members of a census from the GroupCensusMember. It also retrieves the headers based on the fieldsetName.")
    
    Updated input options help retrieve a list of selected plans for each member.
- [InsCensusServiceStd:getMembersWithPlans](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestd__getmemberswithplans.htm&release=264.0.0&type=5 "Use this service to retrieve the list of census members for a given censusId. Corresponding to these census members, the service retrieves the ContractGroupPlanIds from GroupCensusMemberPlan. The service also retrieves headers based on the fieldsetName and planFieldsetName.")
    
    Use the `searchKey` input option to retrieve group census members and their families.
- [InsPolicyService:createOutOfSequencePolicyVersion](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createoutofsequencepolicyversion.htm&release=264.0.0&type=5 "Use this service to initiate an out-of-sequence endorsement for a given policy.")
    
    Use the `createTransaction` and `includePaymentSchedule` options to create transaction and payment schedule entry details.
- [InsPolicyService:createPolicyVersion](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createpolicyversion.htm&release=264.0.0&type=5 "Use this service to create a new version of an existing policy, while maintaining the existing policy record as-is.")
    
    Use the new `ratingDate` option to set the rating date used to price the input JSON.
- [InsPolicyService:createRenewalPolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createrenewalpolicy.htm&release=264.0.0&type=5 "Use this service to create a renewal policy from an existing policy.")
    
    Use the new `ratingDate` and `term` options to set the rating procedure for pricing the renewed policy and the policy term.
- [InsPolicyService:getModifiedPolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__getmodifiedpolicy.htm&release=264.0.0&type=5 "Use this service when a user makes changes to the insured items or insured parties in an existing policy. The service takes the changes the user makes and returns modified policy data, including the recalculated price.")
    
    Use the new `ratingDate` option to set the rating procedure for repricing the policy.
- [InsPolicyService:prepareToRenewPolicy](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__preparetorenewpolicy.htm&release=264.0.0&type=5 "Use this service to calculate the amount required for renewing an existing policy. This service returns renewal premium, taxes, and fees, or the renewal policy JSON without creating a policy.")
    
    Use the new `ratingDate` option to set the rating procedure for repricing the policy.
- [InsPolicyService:removeInsuredItem](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__removeinsureditem.htm&release=264.0.0&type=5 "Use this service to remove an insured item from an existing policy.")
    
    Use the new `ratingDate` option to set the rating procedure for repricing the policy.
- [InsProductAsyncRatingService:repriceProduct](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductasyncratingservicerepriceproduct.htm&release=264.0.0&type=5 "Asynchronously recalculate the price of a product based on selectedProduct JSON and userInput.")
    
    Use the updated `effectiveDate` remote option to set the rating effective date using the YYYY-MM-DD HH:MM:SS" format.
- [InsProductAsyncRatingService:startAsyncRating](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductasyncratingservicestartasyncrating.htm&release=264.0.0&type=5 "Asynchronously calculate product prices based on a list of product IDs.")
    
    Use the updated `effectiveDate` remote option to set the rating effective date using the YYYY-MM-DD HH:MM:SS" format.