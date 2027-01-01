---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26b1346093746974889d688ce20d017c3d0596516801e1326fb7eeffac896afe
title: Group Enrollment Business Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_enrollment_business_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_enrollment_business_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cab91d4689e61c3871f551629dd7e0f85af5cf8dbade99fbf9220f503cfd4492
description: Upload group benefits product enrollment data with census members and dependents by using the Enrollment Census Lightning web component.
products:
  - Insurance
release: "264"
---
# Group Enrollment Business Process

Upload group benefits product enrollment data with census members and dependents by using the Enrollment Census Lightning web component.

Before you begin:

- Create a group class.
- Create group class contribution records.
    
    Only complete this task if you want to specify employer contributions at the member-level in group classes. To learn how, see [Learn About Group Classes and Group Class Contributions](https://help.salesforce.com/s/articleView?id=ind.insurance_get_to_know_about_group_class_and_group_class_contribution_records.htm&release=264.0.0&type=5 "Group classes are groups of members who all receive similar benefits. Examples of group classes include Executives, Managers, and Directors. Group class contributions have details about the benefits provided by the employer for a group class.").
- Map the group classes with contract group plans in the contract group plan group class object.
    
    Only complete this task if you want to filter plans based on the group class.

1. On the Enroll Members tab on the group account page, upload a census CSV file.
2. Select an enrollment census path. If there’s already an enrollment census associated with the account, you can either create a new census or retry with the existing census.
    
    If there's already an enrollment census associated with the account, you can either create a new census or retry with the existing census.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)
    
    Important To prevent creating duplicate policy records, use the retry option if a previous enrollment process failed.
    
    If there isn’t an enrollment census associated with the account, click **Upload CSV** and then select the census CSV file.
3. On the Map Fields screen, map the fields in the uploaded CSV file to the corresponding Group Census Member fields. Map the plan categories fields that specify the plan selection (Vision, Medical, Dental) to the Contract Group Plan ID.
4. Save the uploaded file.
    
    The census is uploaded and shows census members in an expandable tree view.
5. Edit member information, add a dependent, or view coverages by using the member dropdown menu.
6. Confirm plan selections for each member, and then click **Enroll**.
    
    A bell notification lets you know when enrollment is complete. If you receive a bell notification alerting you that enrollment couldn't be completed, generate an error CSV file, fix the identified errors, and try again. To learn how, see [Group Enrollment Error Handling](https://help.salesforce.com/s/articleView?id=ind.insurance_group_enrollment_error_handling.htm&release=264.0.0&type=5 "If you receive a bell notification alerting you that enrollment couldn't be completed, generate an error CSV file, fix the identified errors, and try again.").
7. After enrollment, view policy details on the individual member’s Insurance Policy record.
    
    SEE ALSO
    
    [Group Benefits Bulk Enrollment with Census Management in the Salesforce Data Model](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_bulk_enrollment_with_census_management_in_the_salesforce_data_model.htm&release=264.0.0&type=5 "The Enrollment Census Lightning web component for the Salesforce data model shows group members, dependents, and plan selections. The hierarchical tree view helps brokers and insurance carrier administrators browse through large, detailed data sets more efficiently.")

- **[Group Enrollment Error Handling](https://help.salesforce.com/s/articleView?id=ind.insurance_group_enrollment_error_handling.htm&release=264.0.0&type=5)**  
    If you receive a bell notification alerting you that enrollment couldn't be completed, generate an error CSV file, fix the identified errors, and try again.