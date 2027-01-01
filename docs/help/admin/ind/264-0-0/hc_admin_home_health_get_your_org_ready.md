---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1b6bc343cc05324d18f52f119ed4f6ba2e74fbc6ae54ac13dc4a89b36f2bdff
title: Get Your Org Ready to Use Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_get_your_org_ready.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_get_your_org_ready.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6445698d0c971ab06e76bdc9048cf93b443d3dd0b24965e1f60d5136942d7ef9
description: Before you get started with Home Health, complete a few standard tasks to prepare your org for the feature. Create profiles for your users and manage permission set assignments. You must also make changes to certain objects and generate the default scheduling policy.
products:
  - Health
release: "264"
---
# Get Your Org Ready to Use Home Health

Before you get started with Home Health, complete a few standard tasks to prepare your org for the feature. Create profiles for your users and manage permission set assignments. You must also make changes to certain objects and generate the default scheduling policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-On license</td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)

Tip We also recommend updating object labels so that your end users see tab names commonly used in the home healthcare industry. We’ve provided an interface in the Home Health Settings page that helps you update labels for multiple objects in one go. However, remember to communicate the new names to your users. Our documentation always uses the original names of objects.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note If you customize default Home Health functionality, make sure that you create and link the relevant Care Service Visit and Care Service Visit Plan records for each scheduled visit to maintain proper visit management.

- **[Create Profile and User Records for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_user_profiles.htm&release=264.0.0&type=5)**  
    Users with different roles work on different aspects of Home Health. Schedulers work desk jobs and schedule visits for home healthcare services. Care resources work in the field and visit patient homes to provide care for patients. Based on the access to clinical data, you can further classify care resources as clinicians and caregivers. Based on your organization’s roles and personas, set up profiles for these users.
- **[Assign Permission Sets for Home Health Users](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_manage_permission_sets.htm&release=264.0.0&type=5)**  
    Home Health offers standard permission sets that you can assign to your users according to their roles.
- **[Update the Field-Level Security Permissions for Clinicians, Caregivers, and Schedulers](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_setup_field_level_security_clinician.htm&release=264.0.0&type=5)**  
    To help your clinicians, caregivers, and schedulers easily manage patient home visits, clone the Home Health Clinician, Home Health Caregiver, and Manage Home Health permission sets, and enable the field level access for the required fields.
- **[Update the Field-Level Security Permissions for Care Coordinators](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_setup_field_level_security_care_coordinator.htm&release=264.0.0&type=5)**  
    To help your care coordinators easily manage quoting and budgeting, clone the Home Health Quote permission set and enable field level access for the required fields.
- **[Update the Field-Level Security Permissions for Patients](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_setup_field_level_security_patient.htm&release=264.0.0&type=5)**  
    To help your patients easily view and manage home healthcare details on the Home Health patient portal, clone the Home Health Patient permission set and enable field level access for the required fields.
- **[Configure the Work Order Object](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_configure_work_order.htm&release=264.0.0&type=5)**  
    Configure the Work Order object to use Home Health and improve its experience on the mobile app. Update the page layout with the Patient Detail Lightning and Mobile action and create a Home Health record type.
- **[Home Health Default Scheduling Policy](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_default_scheduling_policy.htm&release=264.0.0&type=5)**  
    Scheduling policies determine how the Field Service engine matches patients with care resources in the field for their visits. Home Health offers a default scheduling policy that you can use to accelerate your implementation.
- **[Create a Bundle Policy for Group Visits](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_bundle_policy.htm&release=264.0.0&type=5)**  
    Enable your home health agency to schedule group visits by defining an appointment bundle policy. Bundle policies determine how Home Health combines multiple patient visits into a single group visit.
- **[Set Up Dependent Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_set_up_dependent_visits.htm&release=264.0.0&type=5)**  
    Enable your home health agency to support dependent visits where two care resources cater to the same patient at the same time. Dependent visits provide care continuity to patients and help improve their overall health outcomes.
- **[Clone and Activate the Create Home Visit Dependency Flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_dependent_visit_flow.htm&release=264.0.0&type=5)**  
    Optimize the scheduling process for dependent home visits by setting up the Create Home Visit Dependency flow. Simply clone the default flow and activate it.
- **[Create a Custom Notification for Dependent Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_custom_notification.htm&release=264.0.0&type=5)**  
    Create a custom notification to send in-app notifications about dependent visits. When schedulers create dependent visits, the Create Home Visit Dependency flow creates the appointment dependency record and uses this custom notification to send a success notification. However, if the record creation fails, the flow sends a failure notification instead so that schedulers can manually create the appointment dependency record.
- **[Enable the Most Recent Reschedule Home Healthcare Visit Flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_enable_latest_reschedule_flow.htm&release=264.0.0&type=5)**  
    Before your users can use the most recent version of the Reschedule Home Healthcare Visit flow to reschedule recurring visits, turn it on from the Home Health Settings page.
- **[Enable the Schedule Home Healthcare Visit flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_enable_latest_schedule_home_visit_flow.htm&release=264.0.0&type=5)**  
    Streamline patient care by enabling schedulers to create and manage home health visits directly from a patient's record page by activating the Schedule Home Healthcare Visit flow. Schedulers can set up an initial start-of-care visit, schedule recurring visits by using advanced recurrence options, or create visits based on patient requests.