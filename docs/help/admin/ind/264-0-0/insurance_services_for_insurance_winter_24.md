---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca80023b71667bc540364ba94de4f5a2fbeb8954d7a2c3948fd149689879e9a1
title: Services for Insurance Winter '24
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_services_for_insurance_winter_24.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_services_for_insurance_winter_24.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f03f22fb790f244ce42ac7fbbc023ed6d978bd7ffcb6a94f4c6ea52771171985
description: Explore new services and updates to existing services in Winter '24.
products:
  - Insurance
release: "264"
---
# Services for Insurance Winter '24

Explore new services and updates to existing services in Winter '24.

## New Services

- [InsCensusServiceStd:deleteAllMembers](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestddeleteallmembers.htm&release=264.0.0&type=5 "Use this service to delete all group census members of the group census passed as input into the service. This service supports small and medium groups with a maximum of 1,000 members (including primary members and dependents). The maximum number of records an org can have in the Group Census Member entity is 150,000.")
    
    Deletes all group census members of the group census passed as input into the service.
- [InsCensusServiceStd:findAccounts](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestdfindaccounts.htm&release=264.0.0&type=5 "Search for existing person accounts by first name, last name, and email, or by a search key and group account.")
    
    Searches for existing person accounts by first name, last name, and email, or by a search key and group account.
- [InsCensusServiceStd:findContacts](https://help.salesforce.com/s/articleView?id=ind.insurance_inscensusservicestdfindcontacts.htm&release=264.0.0&type=5 "Search for existing contacts by first name, last name, and email, or by a search key and group account.")
    
    Searches for existing contacts by first name, last name, and email, or by a search key and group account.
- [InsEnrollmentServiceStd:enrollMembersAsync](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestdenrollmembersasync.htm&release=264.0.0&type=5 "Use this service to enroll large groups of members.")
    
    Enrolls large groups of members
- [InsEnrollmentServiceStd:enrollNewHires](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestdenrollnewhires.htm&release=264.0.0&type=5 "Enroll new census members into their selected plans in the middle of a contract term.")
    
    Enrolls new census members into their selected plans in the middle of a contract term.
- [InsEnrollmentServiceStd:getPolicyDetails](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestdgetpolicydetails.htm&release=264.0.0&type=5 "Retrieve Insurance Policy records for Primary Group Census Members.")
    
    Retrieves Insurance Policy records for Primary Group Census Members.
- [InsGroupClassService:getGroupClassesByAccount](https://help.salesforce.com/s/articleView?id=ind.insurance_insgroupclassservicegetgroupclassesbyaccount.htm&release=264.0.0&type=5 "Fetch the GroupClasses associated with the given AccountId.")
    
    Fetches the Group Classes associated with the given `AccountId`.
- [InsPolicyService:createOutOfSequencePolicyVersion](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice__createoutofsequencepolicyversion.htm&release=264.0.0&type=5 "Use this service to initiate an out-of-sequence endorsement for a given policy.")
    
    Initiates an out-of-sequence endorsement for a given policy.
- [InsPolicyService:getOutOfSequenceEndorsementStatus](https://help.salesforce.com/s/articleView?id=ind.insurance_inspolicyservice_getoutofsequenceendorsementstatus.htm&release=264.0.0&type=5 "Use this service to retrieve the current status of the OutOfSequenceEndorsement async job. The service accepts jobId, policyId, or referencePolicyNumber as an input to fetch the out-of-sequence endorsement operation status.")
    
    Retrieves the current status of the OutOfSequenceEndorsement async job
- [InsProductAsyncRatingService:fetchProductsPrice](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductasyncratingservicefetchproductsprice.htm&release=264.0.0&type=5 "Use this service to fetch asynchronous rating results.")
    
    Fetches asynchronous rating results.
- [InsProductAsyncRatingService:fetchRepriceProductPrice](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductasyncratingservicefetchrepriceproductprice.htm&release=264.0.0&type=5 "Use this service to fetch asynchronous rating results for a reprice product request.")
    
    Fetches asynchronous rating results for a reprice product request.
- [InsProductAsyncRatingService:repriceProduct](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductasyncratingservicerepriceproduct.htm&release=264.0.0&type=5 "Asynchronously recalculate the price of a product based on selectedProduct JSON and userInput.")
    
    Asynchronously recalculates the price of a product based on `selectedProduct` JSON and `userInput`.
- [InsProductAsyncRatingService:startAsyncRating](https://help.salesforce.com/s/articleView?id=ind.insurance_insproductasyncratingservicestartasyncrating.htm&release=264.0.0&type=5 "Asynchronously calculate product prices based on a list of product IDs.")
    
    Asynchronously calculates product prices based on a list of product IDs.
- [InsQuoteService:priceLargeGroupRootItems](https://help.salesforce.com/s/articleView?id=ind.insurance_insquoteservicepricelargegrouprootitems.htm&release=264.0.0&type=5 "This service calculates the price, and optionally taxes and fees, for a specific root item or all root items for a large group quote.")
    
    Calculates the price, and optionally taxes and fees, for a specific root item or all root items for a large group quote.