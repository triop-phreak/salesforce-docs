---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed31ea937f3bf91024fbe900de2028dea5a1c76bb9b5be6e0a661ad9a3df6c9c
title: InsEnrollmentService Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_insenrollmentservice_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservice_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d79e04347d27b7d93de2400b07b685447ee40be14c32f9c943db7f14c97e5401
description: These are the available InsEnrollmentService methods.
products:
  - Insurance
release: "264"
---
# InsEnrollmentService Methods

These are the available InsEnrollmentService methods.

- **[InsEnrollmentService:enrollMembers](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservice__enrollmembers.htm&release=264.0.0&type=5)**  
    Use this service to enroll census members into their selected plans.
- **[InsEnrollmentService:enrollPlans](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservice__enrollplans.htm&release=264.0.0&type=5)**  
    Use this service to create policy (Asset or Insurance Policy) records for enrollee selected medical, dental, vision, and other plans.
- **[InsEnrollmentService:findEnrollees](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservice__findenrollees.htm&release=264.0.0&type=5)**  
    Use this service to allow a user to search for a list of enrolled clients.
- **[InsEnrollmentService:getEligibleMemberProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservice__geteligiblememberproducts.htm&release=264.0.0&type=5)**  
    Use this service to return eligible products for members of a census and groups them by type.
- **[InsEnrollmentService: getEnrolleePolicies](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservice__getenrolleepolicies.htm&release=264.0.0&type=5)**  
    Use this service to allow a user to search for the policies of a given set of enrolled clients.
- **[InsEnrollmentService:getMemberEnrollments](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicegetmemberenrollments_632876.htm&release=264.0.0&type=5)**  
    Use this service to retrieve current enrollments for a member so they can edit the benefits. This service also takes one or more census member Ids and returns enrolled plans for the member and their dependents.
- **[InsEnrollmentService:getRatedProducts](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservice__getratedproducts.htm&release=264.0.0&type=5)**  
    Use the service to return a list of eligible products for a given enrollee and their dependents. The rate band prices for each product are displayed when the plan's rate type is `Composite`.
- **[InsEnrollmentService:modifyEnrollment](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservice__modifyenrollment.htm&release=264.0.0&type=5)**  
    Use this service to modify the enrollments, dependents, and coverages of each enrollment for input members. You can use this service to add new or remove existing plans or add or remove dependents.