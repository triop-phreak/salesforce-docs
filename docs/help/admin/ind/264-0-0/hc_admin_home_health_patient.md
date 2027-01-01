---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fca109a885f6ca278e220959d8e48176820a77ad478d2288a976ceabb2bf2dec
title: Set Up Home Health for Patients
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_patient.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_patient.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0946903b84e2ec99048fb507413da97c909bffcf1b5a23b600b87f43848ce6b
description: Enable seamless communication and care coordination between patients and their home health agency by setting up a dedicated Home Health Experience cloud site for patients. Assign the required permissions to patients, define sharing settings for the org, and configure the Home Health flows. With these configurations, your patients can easily review and manage their home visits, leading to an efficient healthcare experience.
products:
  - Health
release: "264"
---
# Set Up Home Health for Patients

Enable seamless communication and care coordination between patients and their home health agency by setting up a dedicated Home Health Experience cloud site for patients. Assign the required permissions to patients, define sharing settings for the org, and configure the Home Health flows. With these configurations, your patients can easily review and manage their home visits, leading to an efficient healthcare experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Home Health, and Health Cloud for Community Add-on license</td></tr></tbody></table>

**Prerequisites**:

- Verify that Digital Experiences is enabled.
- Select **Allow using standard external profiles for self-registration, user creation, and login** under Digital Experience Settings.
- From the Company Information page in Setup, ensure you have these org-wide user licenses:
    - Customer Community user license
    - Customer Community Login user license
    - Customer Community Plus user license
    - Customer Community Plus Login user license
- [Create a user profile for Experience cloud site users](https://help.salesforce.com/s/articleView?id=platform.users_profiles_cloning.htm&type=5&language=en_US)
    
    Make sure you select a community user license available in the org.
- [Create Experience cloud site user accounts for Home Health patient accounts](https://help.salesforce.com/s/articleView?id=platform.networks_create_external_users.htm&type=5&language=en_US)
    
    Make sure you select the Experience cloud user profile that you created. Also, assign the Home Health Patient permission set to the user account.
    
    After you create the user account, patients receive an email with the login details and a link to reset the password. Patients can then use the new password to log in to the Home Health patient portal.

- **[Build an Experience Site for Home Health Patients](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_patient_experience_site.htm&release=264.0.0&type=5)**  
    Set up an Experience Cloud site with the Home Health Patient Visits lightning component to keep your patients connected with their home health agency. Patients can easily access the site from their personal devices to manage their past, current, and upcoming home visits.
- **[Define Sharing Settings for Home Health Patients](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_patient_sharing_settings.htm&release=264.0.0&type=5)**  
    Give your patients access to the profile picture of their caregivers by defining sharing settings for the User object. When your patients access their Experience cloud site, they can view the picture along with the other home visit details such as visit date, time, and status.
- **[Create a Custom Notification for Patient Requests](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_patient_request_notification.htm&release=264.0.0&type=5)**  
    Create a custom notification for sending in-app notifications to patients about their home visit requests. When a scheduler approves or rejects a patient’s request, the Notify Patients About Home Visits flow uses this custom notification to send a notification to the patient.
- **[Clone and Activate the Notify Patients About Home Visits Flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_notify_patient_flow.htm&release=264.0.0&type=5)**  
    Enhance patient engagement and improve care coordination with patient self-service capabilities by setting up the Notify Patients About Home Visits flow. The flow sends in-app notifications to patients and keeps them up to date about the approval or rejection of their home visit requests. Simply clone the latest version of the flow and activate it.
- **[Activate the Schedule Home Healthcare Visit Flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_schedule_visit_flow.htm&release=264.0.0&type=5)**  
    Optimize the patient self-scheduling process and help your schedulers to easily schedule visits based on patient requests by setting up the Schedule Home Healthcare Visit flow. Simply activate the latest version of the flow and you’re done.
- **[Activate the Reschedule Home Healthcare Visit Flow](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_reschedule_visit_flow.htm&release=264.0.0&type=5)**  
    Streamline and expedite the home visit rescheduling process for reschedule requests raised by patients by setting up the Reschedule Home Healthcare Visit flow. Simply activate the latest version of the flow and you’re done.

#### See Also

- [_Salesforce Help_: Home Health Portal for Patients](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_patient.htm&type=5&language=en_US)
- [_Salesforce Help_: Mobile Publisher for Salesforce App](https://help.salesforce.com/s/articleView?id=xcloud.s1_branded_apps.htm&type=5&language=en_US)
- [_Salesforce Help_: Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&type=5&language=en_US)
- [_Salesforce Help_: Build and Customize Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_build.htm&type=5&language=en_US)