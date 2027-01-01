---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92571ca1d4d378fdf8ef58563575f17c414d6510117fc27d76ccc21eb908f259
title: Group Enrollment Error Handling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_enrollment_error_handling.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_enrollment_error_handling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56fc3baa14dbade2cfd85524953a9fb999a5ef0c944e6869101aa8541fe1198a
description: If you receive a bell notification alerting you that enrollment couldn't be completed, generate an error CSV file, fix the identified errors, and try again.
products:
  - Insurance
release: "264"
---
# Group Enrollment Error Handling

If you receive a bell notification alerting you that enrollment couldn't be completed, generate an error CSV file, fix the identified errors, and try again.

1. Click **Generate Error CSV** on the Actions tab of the account page.
    
    A CSV file summarizing the errors is created and attached to the account record in the Files section on the Related tab.
2. To view the error, download and review the CSV file.
3. Resolve the error (or errors) listed on the CSV file.
4. Follow the enrollment steps in [Group Enrollment Business Process](https://help.salesforce.com/s/articleView?id=ind.insurance_group_enrollment_business_process.htm&release=264.0.0&type=5 "Upload group benefits product enrollment data with census members and dependents by using the Enrollment Census Lightning web component.") using the Retry option to complete enrollment using an existing census.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)
    
    Important To prevent creating duplicate policy records, use only the retry option if enrollment previously failed.
    
    SEE ALSO
    
    [Error Handling for Bulk Enrollment](https://help.salesforce.com/s/articleView?id=ind.insurance_error_handling_bulk_enrollment.htm&release=264.0.0&type=5 "During the bulk enrollment process, errors may occur during a CSV file upload or because of missing or inaccurate data processes by asynchronous enrollment job. Get notified when the enrollment is completed and receive a list of errors if enrollment couldn't be completed.")
    
    [Bulk Enrollment Errors](https://help.salesforce.com/s/articleView?id=ind.insurance_common_bulk_enrollment_errors.htm&release=264.0.0&type=5 "The most common errors in asynchronous census enrollment occur because of incorrect or incomplete input in the census. But flow configuration and exceptions can also cause asynchronous rating errors. The batch job status can help you locate where in the enrollment process an error happened.")