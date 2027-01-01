---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f423a4b28606a36509121bb730dc505d131d1f755fed7012ac73e0890b9199b
title: Home Health for Life Sciences Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_home_health.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_home_health.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d4b978f0f415058f6b1639d2798128f96038e1085cd1f6e7a78faa3b1a2269c
description: Use Home Health in Life Sciences Cloud to efficiently schedule and manage visits for your organization’s home healthcare services. Help your users automate large parts of their operations, such as scheduling recurring visits and managing field resource assignments using Home Health.
products:
  - Life Sciences
release: "264"
---
# Home Health for Life Sciences Cloud

Use Home Health in Life Sciences Cloud to efficiently schedule and manage visits for your organization’s home healthcare services. Help your users automate large parts of their operations, such as scheduling recurring visits and managing field resource assignments using Home Health.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Life Sciences Cloud license and the Health Cloud Starter Add-On license.</td></tr></tbody></table>

## User Personas and Permission Sets

This table lists the permission sets available in Life Sciences Cloud. Assign these permissions to users according to their roles.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d169121e69">User Persona</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d169121e72">Permission Set</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d169121e69 ">Scheduler</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d169121e72 ">
              <ul>
                <li>Field Service Call Center Rep Permissions</li>

                <li>Field Service Dispatcher Permissions</li>

                <li>Health Cloud Utilization Management (Optional)</li>

                <li>Manage Home Health</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d169121e69 ">Field worker with access to clinical data</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d169121e72 ">
              <ul>
                <li>Field Service Resource Permissions</li>

                <li>FieldServiceMobileStandardPermSet (Optional)</li>

                <li>Home Health Clinician</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d169121e69 ">Field worker without access to clinical data</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d169121e72 ">
              <ul>
                <li>Field Service Resource Permissions</li>

                <li>FieldServiceMobileStandardPermSet (Optional)</li>

                <li>Home Health Caregiver</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Home Health Configuration

Home Health is available in Health Cloud and Life Sciences Cloud. While the required editions differ in Life Sciences Cloud, the configuration steps are the same across both platforms. You can use the links below to Health Cloud documentation to complete the setup for Home Health for Life Sciences Cloud.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Life Sciences Cloud license and the Health Cloud Starter Add-On license.</td></tr></tbody></table>

The topics that are applicable for setting up Home Health for Life Sciences Cloud include:

- [Learn About Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_learn_about_home_health.htm&language=en_US)
- [Home Health Data Model and Permissions](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_data_model_and_permissions.htm&language=en_US)
- Enable FHIR-Aligned Clinical Data Model. See [The Clinical Data Model and FHIR](https://help.salesforce.com/s/articleView?id=ind.lsc_clinical_data_model_fhir.htm&language=en_US).
- [Enable Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_enable_feature.htm&language=en_US)
    
    A dedicated Home Health Settings page is available in Life Sciences Cloud. To access it, navigate to Setup and find Home Health settings under Life Sciences. The page shows the guided setup for Home Health.
- [Get Your Org Ready to Use Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_get_your_org_ready.htm&language=en_US)
    
    These tasks apply to Life Sciences Cloud:
    
    - Create Profiles for Home Health Users
    - Assign Permission Sets for Home Health Users
    - Update the Field-Level Security Permissions for Clinicians and Caregivers
    - Update the Field-Level Security Permissions for Patients
    - Configure the Work Order Object
    - Home Health Default Scheduling Policy
    - Create a Bundle Policy for Group Visits
    - Set Up Dependent Home Visits
    - Clone and Activate the Create Home Visit Dependency Flow
    - Create a Custom Notification for Dependent Home Visits
    - Enable the Most Recent Reschedule Home Healthcare Visit Flow
    - Enable the Schedule Home Healthcare Visit Flow
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Update the Field-Level Security Permissions for Care Coordinators isn't applicable to Life Sciences Cloud.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Customer Service Request picklist values (Status, Type) and CSR Detail Type picklist values are not rendering for LSC users. These are dynamic enum values seeded via an Upgrade Action (HealthCloudUpgradeActionsProvider230.java, csrProvider = "LS") rather than standard static picklists, so users might have to trigger this Upgrade Action or create the values manually.
- [Set Up Field Resources, Regions, and Times](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_resource_setup.htm&language=en_US)
- [Define Service Report Templates](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_service_report_template.htm&language=en_US)
- [Define Skills, Preferences, Objectives, and Work Types](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_define_skills_and_work_types.htm&language=en_US)
- [Define Work Plan Templates for Home Health Visits](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_work_plan_templates.htm&language=en_US)
- [The Home Health User Interface](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_components.htm&language=en_US)
- [Handle Field Resource Absences in Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_resource_absence_handling.htm&language=en_US)
- [Enhanced Scheduling and Optimization for Home Health](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_enhanced_scheduling_and_optimization.htm&language=en_US)
- [Set Up Home Visit Broadcasting](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_visit_broadcast.htm&language=en_US)
- [Set Up Electronic Visit Verification](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_visit_verification.htm&language=en_US)
- [Set Up Briefcase Records](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_setup_briefcase.htm&language=en_US)
- [Customize Multi-Address Scheduling](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_customize_multi_address_scheduling.htm&language=en_US)
- [Set Up Home Health for Patients](https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_patient.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note

These Health Cloud setup topics aren't applicable to Life Sciences Cloud:

- Set Up Quoting and Budgeting for Home Visits
- Set Up Assessments for Home Health
- Integrate Home Health with Integrated Care Management
- Set Up Medication Administration and Management for Home Visits
- Agentforce for Home Health
- Artificial Intelligence for Home Health

Use Home Health

Manage your home healthcare visits, preferences, and authorizations. Use these links to learn how to perform these tasks to manage field services.

- [Manage Users and Field Operations](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_users_field_operations.htm&language=en_US)
    
    The Care Coordinator persona isn't applicable in Life Sciences Cloud.
- [Manage Patient Preferences](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_preferences.htm&language=en_US)
- [Manage Home Visits and Authorizations](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_visits_assignments.htm&language=en_US)
- [Manage Electronic Verification of Home Visits](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_visit_verification.htm&language=en_US)
- [Home Health Portal for Patients](https://help.salesforce.com/s/articleView?id=ind.hc_home_health_patient.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note

These topics aren’t applicable to the Life Sciences Cloud users:

- Manage Quoting and Budgeting of Home Visits
- Complete Assessments During Home Healthcare Visits
- Manage Patient Medications During Home Visits
- Manage Patient's Care Plans During Home Visits
- Agentforce for Home Health
- Artificial Intelligence for Home Health