---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93e5e7113e41e432fff4db98abb633d923da559d270f06d2f4ed67f379e0f2d8
title: Upload Group Census Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_upload_group_census_data_and_bulk_enroll_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_upload_group_census_data_and_bulk_enroll_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3195420c0f42390c6884db46d5cdb9c4c92bc72445910eecca3dc66b6bd03a5b
description: After a contract is in place, upload group benefits product enrollment data with census members and dependents.
products:
  - Insurance
release: "264"
---
# Upload Group Census Data

After a contract is in place, upload group benefits product enrollment data with census members and dependents.

You can enroll up to 10,000 members and 30 distinct plans.

Keep these guidelines in mind.

- Don't include an extra empty line at the end of the CSV file.
- Remove any trailing spaces before the comma in all column headers to improve upload performance.
- Include the plans to be enrolled for every member and dependent records.
- The Census Upload uses First Name, Last Name, and Email in the CSV file to identify a member during updating the member's personal information, selecting a plan, or to add a new member. It's recommended to provide unique values for these fields to avoid identifying multiple records associated with one member in the census.
- The column header for plan selections in the CSV file must be same as **Type** field for the product. For example, if you select Medical Premium Plan and the **Type** field for the product is Medical, the column name must be Medical, and it must be mapped to **Contract Group Plan ID**.
- The group class that you select for the primary member is automatically selected for the corresponding dependents irrespective of the group class that's provided for dependents.

1. From an Account page, select the tab where you have configured the Enrollment LWC, and then click **Upload Census**.
    
    In the .csv file, specify different coverages for the same plan using a pipe separator for both primary and dependent members.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note Don't specify more than five distinct plans in the .csv file for bulk enrollment.
    
    A system admin configures the enrollment workflow on this page.
    
    ![Upload Census button on an Account page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/upload_census.png)
2. Map fields in the source data to fields in Group Census Member records.
    
    - The number of fields to map is the same as the number of columns in the source file.
    - The field labels are the same as the column headings in the source file.
    - The field values displayed in the dropdown lists are populated from the Group Census Member object.
        
        ![Field mappings for the group census data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/j-l/mapping_fields_bulk_enrollment.png)
    
    After mapping fields and clicking **Save,** uploaded census members appear in a hierarchical tree view.
3. Click **Enroll**.
    
    The `InsEnrollmentServiceStd:enrollMembersAsync` service creates policies for the group census members and calculates the employer contribution based on the group class specified for the primary members. To learn about the other tasks the service performs, see [InsEnrollmentServiceStd:enrollMembersAsync](https://help.salesforce.com/s/articleView?id=ind.insurance_insenrollmentservicestdenrollmembersasync.htm&release=264.0.0&type=5 "Use this service to enroll large groups of members."). To learn about how the employer contribution is calculated for the created policies, see [Configure Data to Populate Employer Contribution in Policy Records](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_data_to_populate_employer_contribution_on_policy_records.htm&release=264.0.0&type=5 "Store employer contribution percentages and amounts in the policies created by the enrollment process.").
    
    A message confirms that the enrollment request has been initiated and provides a request ID.
    
    On the Insurance contract, the custom **Insurance Async Bulk Request** field shows the request ID link, and the **Enrollment Census** field shows the census ID of the census object with the uploaded members.
    
    ![Insurance Contract page with the Request ID link in the Insurance Async Bulk Request field and the Census ID in the Enrollment Census field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/j-l/insurance_contract.png)