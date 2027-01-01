---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d26963d89e7ca12dd2b73b768e76d24d9b08455f2d11925a2a7932df3ec4cb1d
title: Configure New Hire Enrollment and Termination Workflows for the Salesforce Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_new_hire_enrollment_termination_workflows_salesforce_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_new_hire_enrollment_termination_workflows_salesforce_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c09be02d7ec0065eb1b1a0910bd0f6d7cc758cfb8b8f503b5f7c2846818f08bb
description: The Mid-term Adjustments Lightning web component gives insurance carrier administrators a straightforward way to terminate group census members individually or in bulk asynchronously and enroll new hires in the middle of a contract term asynchronously.
products:
  - Insurance
release: "264"
---
# Configure New Hire Enrollment and Termination Workflows for the Salesforce Data Model

The Mid-term Adjustments Lightning web component gives insurance carrier administrators a straightforward way to terminate group census members individually or in bulk asynchronously and enroll new hires in the middle of a contract term asynchronously.

## Add the Mid-Term Adjustments LWC to the Account Page

On a group Account page, from the Setup menu, click **Edit Page**. In the Lightning App Builder, add a custom tab, and then drag the **Mid-Term Adjustments** component into it.

![Adding Mid-Term Adjustments LWC to the Account Page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/m-n/midterm_adjustments_lwc.png)

## Input Parameters

Specify input parameters for the Mid-Term Adjustments Lightning web component properties.

| INPUT PROPERTY | PURPOSE |
| --- | --- |
| Bulk Termination CSV Template | The name of the template CSV file for bulk termination. |
| New Hire CSV Template | The name of the template CSV file for new hire enrollment. |
| Person Account Enabled | Specifies whether the user uses the Person Account flow for enrollment. |

- **[Set Up New Hire Enrollment CSV Template](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_new_hire_enrollment_csv_template.htm&release=264.0.0&type=5)**  
    Use the New Hire Enrollment CSV template to enter the enrollment details for the new hire enrollment process.
- **[Set Up the Bulk Termination CSV Template](https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_bulk_termination_and_new_hire_enrollment_csv_templates.htm&release=264.0.0&type=5)**  
    The template stores details required for the bulk termination process.
- **[Create the Insurance Enrollment Batch Job for Asynchronous New Hire Enrollment](https://help.salesforce.com/s/articleView?id=ind.insurance_create_insurance_enrollment_batch_job_asynchronous_enrollment.htm&release=264.0.0&type=5)**  
    Create a batch job to process new hire enrollment requests asynchronously.
- **[Configure the Salesforce Flow for New Hire Enrollment](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_salesforce_flows_new_hire_enrollment.htm&release=264.0.0&type=5)**  
    The Enrollment flow compiles available products for group census members and process bulk enrollment.
- **[Configure the OmniScript and Set Up Error Handling for New Hire Enrollment](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_omniscript_set_up_error_handling_new_hire_enrollment.htm&release=264.0.0&type=5)**  
    Customize the OmniScript that walks users through uploading census data for Group Benefits new hire enrollments. Set up error handling to get notified if any errors occur during a CSV file upload and when completed asynchronous jobs identify missing or incomplete data
- **[Configure the FlexCard to Launch New Hire Enrollment OmniScript on Group Account Page](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_flexcard_launch_omniscript_group_account_page.htm&release=264.0.0&type=5)**  
    After you configure the FlexCard to launch the New Hire Enrollment OmniScript on the Group Account page for the new hire enrollment process.