---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e29ccc67f51bd6fa58379740e80950a8d72918f4d81b413b10e00fcd68a95b9
title: Configure the Bulk Enrollment Workflow for the Salesforce Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_bulk_enrollment_workflow_salesforce_data_model_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_bulk_enrollment_workflow_salesforce_data_model_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b5f694dae2aa750e6987d31a769ff67bb0c0ce4adc7e3568f70fc5f5538c4a0
description: Create a workflow that gives gives insurance carrier administrators a straightforward way to upload Group Benefits enrollment data for large groups with signed contracts.
products:
  - Insurance
release: "264"
---
# Configure the Bulk Enrollment Workflow for the Salesforce Data Model

Create a workflow that gives gives insurance carrier administrators a straightforward way to upload Group Benefits enrollment data for large groups with signed contracts.

`InsEnrollmentServiceStd:enrollMembers` runs the enrollment process synchronously and can enroll up to 200 members and two distinct plans.

The Enrollment Lightning web component works with the `InsEnrollmentServiceStd:enrollMembersAsync` service to support enrollment for large groups asynchronously. You can enroll up to 10,000 members and 30 distinct plans. With this service, the LWC also provides a way to handle errors that occur during enrollment.

- **[Configure the Bulk Enrollment Census Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_bulk_enrollment_census_lightning_web_component.htm&release=264.0.0&type=5)**  
    The Enrollment Census Lightning web component gives insurance carrier administrators a straightforward way to upload census information with plan selection for Group Benefits Bulk Enrollment.
- **[Download the Bulk Enrollment Configuration Solution](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_omniscript_error_handling_capability_bulk_enrollment.htm&release=264.0.0&type=5)**  
    Before you configure the OmniScript and error handling for bulk enrollment and new hire enrollment processes, download the custom solution that's available as a static resource.
- **[Configure the Bulk Enrollment OmniScript](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_bulk_enrollment_omniscript.htm&release=264.0.0&type=5)**  
    Customize the OmniScript that guides users through uploading census data for Group Benefits bulk enrollments and that creates the related objects in the Salesforce data model.
- **[Set up Error Handling for Bulk Enrollment](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_error_handling_capability_bulk_enrollment.htm&release=264.0.0&type=5)**  
    Get notified if any errors occur during a CSV file upload and when completed asynchronous jobs identify missing or incomplete data.
- **[Create the Insurance Enrollment Batch Job for Asynchronous Bulk Enrollment](https://help.salesforce.com/s/articleView?id=ind.insurance_create_insurance_enrollment_batch_job_asynchronous_enrollment_.htm&release=264.0.0&type=5)**  
    Create a batch job to process bulk enrollment requests asynchronously.
- **[Configure Create Contacts Invocable Action](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_create_contacts_invocable_action.htm&release=264.0.0&type=5)**  
    Create matching rules and duplicate rules for the Contact object to avoid fuzzy matching and create contacts for the census members during bulk enrollment and new hire enrollment.
- **[Configure the Salesforce Flow for Enrollment](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_salesforce_flow_for_enrollment.htm&release=264.0.0&type=5)**  
    Use this flow to enroll group census members and create insurance policies based on their plan selection in the group census member plan.
- **[Configure Data to Populate Employer Contribution in Policy Records](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_data_to_populate_employer_contribution_on_policy_records.htm&release=264.0.0&type=5)**  
    Store employer contribution percentages and amounts in the policies created by the enrollment process.