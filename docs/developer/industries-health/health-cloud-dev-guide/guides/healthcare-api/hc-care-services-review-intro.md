---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec2d7477a7d16925d074b070cd93a99f9160d65d73fe865e4d3e7fda3c081bdc
title: Care Services Review and Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-care-services-review-intro.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/hc-care-services-review-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 238e4178b83bb7f98211a51b565f3e9f0374de4f89874fcb7a886b4e3e4a0d0f
products:
  - Life Sciences
---

# Care Services Review and Response

These RESTful APIs support data elements required for ANSI X12 278 format Health Care Services Review and Response. Also referred to as ANSI 278 Authorization APIs, they enable payer organizations to electronically receive prior authorization requests and referral requests from providers. Other users of these APIs can be healthcare providers, payers, plan sponsors, or other entities involved in health care services review, such as clearinghouses.

|User Permissions Needed| |
|-----------------------|--|
|To access care services APIs|Health Cloud Utilization Management Permission Set|

These APIs facilitate communication between two parties for the following cases:

-   Appeals
-   Drug Requests
-   Admissions
-   Healthcare Service Requests
-   Referrals
-   Complaints
-   Grievances

[Care Services Review Requests (PATCH)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/resources/auth-requests/hc-resource-care-services-review.md#care-services-review-requests-patch)

Depending on the type of care service review request (drug request, prior authorization, and so on), and the content of the request body, this API creates one or more records for `Case, CareRequest, CareRequestExtension, CareRequestDrug, CareRequestItem, or CareRequestDiagnosis.`.

The following diagram shows what happens when you make a POST request to this API, to create a care services review request.

![Diagram explaining what happens when a care services review request is triggered.](https://developer.salesforce.com/media/shared/hc_care_services_diagram.png)

[Care Services Review Requests (GET)](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/resources/auth-requests/hc-resource-care-services-review.md#care-services-review-requests-get)

You can get Care Services Review Response for one or more care service review requests, by either using their Salesforce IDs or external source system IDs. Use `section` query parameter to have granular filters. Some examples of valid values in `section` are, `Subscriber, Patient, CareDiagnoses, CareRequestItems, CareRequestDrugs, TransportLocations, CareRequest`, or `CareRequestCase`.

-   **[Care Services Review Resources](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/resources/auth-requests/hc-resource-care-services-review.md#care-services-review-resources)**  


    Use these resources to create or update care services review requests, or get information about the status of existing requests.


**See Also**  


-   [*Salesforce Help*: Handle Care Requests with Utilization Management](https://help.salesforce.com/articleView?id=utilization_management.htm)
-   [*Salesforce Help*: What is a Care Request?](https://help.salesforce.com/articleView?id=care_request.htm)
-   [*Salsforce Help*: How Are Care Requests Reviewed?](https://help.salesforce.com/articleView?id=utilization_management_types.htm)
-   [ANSI X12 278 - Request for Review and Response Examples](http://www.x12.org/examples/005010X217/)
-   [*Salesforce Help*: Enable Person Accounts](https://help.salesforce.com/articleView?id=account_person_enable.htm)

