---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 984e330abd0fa054334fad8d1a814a8e75f997fcd4901b4813b42bd8a91650da
title: Upload New Hire Census Data for Enrollment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_upload_new_hire_census_data_new_hire_enrollment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_upload_new_hire_census_data_new_hire_enrollment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ada0a116312dad269d0f714e362f9affc67b109b46e7b6423c472f3b85721f26
description: After a contract is in place, upload group benefits product enrollment data with new hire census members and dependents.
products:
  - Insurance
release: "264"
---
# Upload New Hire Census Data for Enrollment

After a contract is in place, upload group benefits product enrollment data with new hire census members and dependents.

1. From an Account page, click **Bulk Enroll New Hires**.
2. Click **Upload Census**.
3. Map fields in the source data to fields in Group Census Member records.
    
    - The field labels are the same as the column headings in the source file.
    - The field values displayed in the dropdown lists are populated from the Group Census Member object.
        
        ![Field mappings for the new hire census data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/j-l/mapping_fields.png)
    
    After mapping fields and clicking **Save,** uploaded census members appear in a hierarchical tree view.
4. Click **Enroll**.
    
    The `InsEnrollmentServiceStd:enrollMembersAsync` service creates policies for new hires and calculates the employer contribution on a prorated basis based on the group class specified for the primary members.

During the new hire enrollment process, you may encounter errors during uploading a CSV file or when the asynchronous enrollment jobs are completed. Get notified when the enrollment is completed, and receive a list of errors if enrollment couldn't be completed.

To learn how to handle errors for the new hire enrollment process, see [Error Handling for Bulk Enrollment](https://help.salesforce.com/s/articleView?id=ind.insurance_error_handling_bulk_enrollment.htm&release=264.0.0&type=5 "During the bulk enrollment process, errors may occur during a CSV file upload or because of missing or inaccurate data processes by asynchronous enrollment job. Get notified when the enrollment is completed and receive a list of errors if enrollment couldn't be completed.").