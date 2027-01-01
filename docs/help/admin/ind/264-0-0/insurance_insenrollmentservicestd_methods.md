---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a44b1844e38d3ec3792bc4a8fb10394cb40cd58f10fb5c63eba3ec52603b069
title: InsEnrollmentServiceStd Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insenrollmentservicestd_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestd_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f282c02f74730a0b2cf45c99e5b30852fa33b087eb10669295947f786f27b7d
description: These are the available InsEnrollmentServiceStd methods.
products:
  - Insurance
release: "264"
---
# InsEnrollmentServiceStd Methods

These are the available InsEnrollmentServiceStd methods.

- **[InsEnrollmentServiceStd:enrollFamily](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestd_enrollfamily.htm&release=264.0.0&type=5)**  
    ​Use this service to enroll one family within one root plan that includes a primary member and associated dependents with coverages.
- **[InsEnrollmentServiceStd:enrollMembersAsync](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestdenrollmembersasync.htm&release=264.0.0&type=5)**  
    Use this service to enroll large groups of members.
- **[InsEnrollmentServiceStd:enrollMembers](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestd__enrollmembers.htm&release=264.0.0&type=5)**  
    Use this service to enroll census members into their selected plans.
- **[InsEnrollmentServiceStd:enrollNewHires](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestdenrollnewhires.htm&release=264.0.0&type=5)**  
    Enroll new census members into their selected plans in the middle of a contract term.
- **[InsEnrollmentServiceStd:enrollPlans](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestd__enrollplans.htm&release=264.0.0&type=5)**  
    Use this service to create insurance policy (`InsurancePolicy`) records for member's selected medical, dental, vision, and other plans.
- **[InsEnrollmentServiceStd:getMemberEnrollments](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicegetmemberenrollmentsstd_632876.htm&release=264.0.0&type=5)**  
    Use this service to retrieve current enrollments for a member. This service takes one or more census member Ids and returns enrolled plans for the member and associated dependents.
- **[InsEnrollmentServiceStd:getPolicyDetails](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestdgetpolicydetails.htm&release=264.0.0&type=5)**  
    Retrieve Insurance Policy records for Primary Group Census Members.
- **[InsEnrollmentServiceStd:getRatedGroupProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestd_getratedgroupproducts.htm&release=264.0.0&type=5)**  
    Use this service to calculate price to opt for a root plan with coverages for a family. The service also provides employee and employer contributions for a policy before enrollment, and supports proration for new hires.