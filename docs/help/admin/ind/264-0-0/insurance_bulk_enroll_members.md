---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef7c8559be94a33b7fcc99a04370a19503e4186413b138ff84f75fcd9c742f04
title: Bulk Enroll Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_bulk_enroll_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_bulk_enroll_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84559aa05b9e738e1a62d717e419a5f93546df000c44440bf1447270e034bd2b
description: You can bulk enroll up to 10,000 census members into their selected plans and policies.
products:
  - Insurance
release: "264"
---
# Bulk Enroll Members

You can bulk enroll up to 10,000 census members into their selected plans and policies.

After you upload the group census data, click **Enroll**.

The `InsEnrollmentServiceStd:enrollMembersAsync` service creates policies for the group census members and calculates the employer contribution based on the group class specified for the primary members. To learn about the other tasks the service performs, see [InsEnrollmentServiceStd:enrollMembersAsync](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestdenrollmembersasync.htm&release=264.0.0&type=5 "Use this service to enroll large groups of members."). To learn about how the employer contribution is calculated for the created policies, see [Configure Data to Populate Employer Contribution in Policy Records](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_data_to_populate_employer_contribution_on_policy_records.htm&release=264.0.0&type=5 "Store employer contribution percentages and amounts in the policies created by the enrollment process.").

A message confirms that the enrollment request has been initiated and provides a request ID.

On the Insurance contract, the custom **Insurance Async Bulk Request** field shows the request ID link, and the **Enrollment Census** field shows the census ID of the census object with the uploaded members.

![Insurance Contract page with the Request ID link in the Insurance Async Bulk Request field and the Census ID in the Enrollment Census field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/j-l/insurance_contract.png)

- **[Bulk Enrollment Errors](https://help.salesforce.com/s/articleView?id=ind.insurance_common_bulk_enrollment_errors.htm&release=264.0.0&type=5)**  
    The most common errors in asynchronous census enrollment occur because of incorrect or incomplete input in the census. But flow configuration and exceptions can also cause asynchronous rating errors. The batch job status can help you locate where in the enrollment process an error happened.
- **[Error Handling for Bulk Enrollment](https://help.salesforce.com/s/articleView?id=ind.insurance_error_handling_bulk_enrollment.htm&release=264.0.0&type=5)**  
    During the bulk enrollment process, errors may occur during a CSV file upload or because of missing or inaccurate data processes by asynchronous enrollment job. Get notified when the enrollment is completed and receive a list of errors if enrollment couldn't be completed.