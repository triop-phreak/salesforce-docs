---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc920cb2ab2e6ca17feff7b3d5f184d67ac3d2e7e7c60a72ce66f39db55768ae
title: Compare the Salesforce Scheduler Flow with Intelligent Appointment Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_compare_with_scheduler_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_compare_with_scheduler_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b124028f7eee9bbe1eef4f249fcc37dd8ab9187c2488e9e50262fd36b7b1638
description: If you use only Salesforce Scheduler to book healthcare appointments, learn how Intelligent Appointment Management enhances the scheduling experience with more precise provider searches, flexible scheduling options, automated appointment guidance, and predictive analysis.
products:
  - Health
release: "264"
---
# Compare the Salesforce Scheduler Flow with Intelligent Appointment Management

If you use only Salesforce Scheduler to book healthcare appointments, learn how Intelligent Appointment Management enhances the scheduling experience with more precise provider searches, flexible scheduling options, automated appointment guidance, and predictive analysis.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Powerful Provider Search

The provider data model helps schedulers connect patients with the most suitable providers more efficiently. Provider search includes criteria such as specialty, provider type, languages spoken, and whether the provider accepts new patients. If you already use provider search, you can use your existing provider data with Intelligent Appointment Management.

Multi-Step Scheduling

Book a series of related appointments at once. For example, use prebuilt workflows in Intelligent Appointment Management to book a series of pre-surgical procedures or vaccinations.

Personalized Appointment Guidance

A custom screen flow improves the efficiency of call center agents. The flow guides agents in selecting a work type, provider preferences, and an engagement channel. Further customize the scheduling workflow by using work type code set bundles that associate custom flows with specific work types.

Side-by-Side Calendar View

Book multiple providers and assets for an appointment by comparing resource availability in a calendar view.

Integration with Multiple Scheduling Systems

Get a comprehensive view of provider availability by connecting to both Salesforce Scheduler and an external electronic health record (EHR) system.

Faster Transition to Self-Service Appointments

If you already use Intelligent Appointment Management internally, you have a head start on setting up self-scheduling for patients. A guided setup leads you through each configuration step with clear, simple directions, and links to contextual Help pages.

Predictive Analytics to Reduce No-Shows

The CRM Analytics Prediction for Intelligent Appointment Management add-on highlights the days and times when a patient is most likely to show up.

## Intelligent Appointment Management Scheduling Flows

 
| Scheduling Workflow | Appointment Details |
| --- | --- |
| One-on-one scheduling | One patient, one provider |
| Multi-step scheduling | A series of related appointments at predetermined intervals, such as a 3-step vaccination series |
| Recurring scheduling | A series of ongoing appointments at a specified frequency, such as physical therapy appointments that occur every Wednesday for 12 weeks |
| Asset scheduling | Rooms, equipment, and non-schedulable assets such as wheelchairs and canes |
| Multi-resource scheduling | Multiple providers, patients, rooms, equipment, and other assets, all booked at once |

## Objects Used by Salesforce Scheduler and Intelligent Appointment Management

Certain objects are used to schedule appointments, and others are created by the scheduling process.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113390e217">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113390e220">Salesforce Scheduler</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113390e223">Intelligent Appointment Management</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="3" style="vertical-align:top;" headers="d113390e217 d113390e220 d113390e223 ">One-on-One Scheduling</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Provider Search objects</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">&nbsp;</td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">
              <p>Healthcare Practitioner Facility Appointment</p>
              <p style="margin-bottom:0;">Use of this object is required
                for external scheduling systems.</p>
            </td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">&nbsp;</td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_v5y_zzt_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_v5y_zzt_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Named Credential</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">&nbsp;</td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_wd4_115_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_wd4_115_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Service Appointment</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_lwf_b15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_lwf_b15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_wg3_b15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_wg3_b15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">
              <p>Clinical Encounter</p>
              <p style="margin-bottom:0;">Use of this object is optional.</p>
            </td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">&nbsp;</td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_o1g_d15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_o1g_d15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Assigned Resource</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_whw_315_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_whw_315_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_bk3_k15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_bk3_k15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Service Territory</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_cvm_j15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_cvm_j15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_z4g_k15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_z4g_k15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Service Territory Member</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_gyk_j15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_gyk_j15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_f2f_k15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_f2f_k15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Service Resource</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_vtj_j15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_vtj_j15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_oqd_k15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_oqd_k15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Operating Hours</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_g43_j15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_g43_j15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_tmc_k15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_tmc_k15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Time Slot</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_cjh_j15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_cjh_j15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_wkb_k15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_wkb_k15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Shift</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_wbg_j15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_wbg_j15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_g31_k15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_g31_k15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Appointment Topic Time Slot</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_ht2_j15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_ht2_j15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_dgz_j15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_dgz_j15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Service Territory Work Type</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_kcd_j15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_kcd_j15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_hcy_j15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_hcy_j15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Work Type</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_mm1_j15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_mm1_j15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_lz5_j15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_lz5_j15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">
              <p>Work Type Code Set Bundle</p>
              <p style="margin-bottom:0;">This object specifies the scheduling system
                associated with a given work type.</p>
            </td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">&nbsp;</td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_dql_p15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_dql_p15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Code Set Bundle</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">&nbsp;</td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_gmk_p15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_gmk_p15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Code Set</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">&nbsp;</td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_hq3_p15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_hq3_p15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Work Type Group</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_gtd_r15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_gtd_r15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Appointment Invitation</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_nn5_s15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_nn5_s15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_qsf_t15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_qsf_t15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Engagement Channel Type</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_zbt_s15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_zbt_s15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_tl2_t15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_tl2_t15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Engagement Channel Work Type</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_hwr_s15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_hwr_s15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_zxc_t15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_zxc_t15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Appointment Reason</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">&nbsp;</td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_myx_w15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_myx_w15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Appointment Reason Engagement Channel Type</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">&nbsp;</td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_kvw_w15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_kvw_w15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Shift Engagement Channel</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_wjg_x15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_wjg_x15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_prv_w15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_prv_w15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Identifier</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">&nbsp;</td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_ub5_w15_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_ub5_w15_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="3" style="vertical-align:top;" headers="d113390e217 d113390e220 d113390e223 ">Multi-Step Scheduling</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Service Appointment Group</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">&nbsp;</td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_odx_2b5_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_odx_2b5_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Work Procedure</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">&nbsp;</td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_yvv_2b5_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_yvv_2b5_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Work Procedure Step</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">&nbsp;</td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_g3t_2b5_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_g3t_2b5_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="3" style="vertical-align:top;" headers="d113390e217 d113390e220 d113390e223 ">Asset Scheduling</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Asset</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_yg4_lb5_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_yg4_lb5_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_qmz_lb5_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_qmz_lb5_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Asset Type</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">&nbsp;</td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_nhc_mb5_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_nhc_mb5_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Work Type Asset Type</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">&nbsp;</td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_xkd_mb5_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_xkd_mb5_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Service Appointment Asset</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">&nbsp;</td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_n32_mb5_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_n32_mb5_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e217 ">Identifier</td>

            <td data-label="Salesforce Scheduler" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e220 ">&nbsp;</td>

            <td data-label="Intelligent Appointment Management" class="slds-cell-wrap" style="vertical-align:top;" headers="d113390e223 ">
              <a name="hc_admin_appointment_management_compare_with_scheduler_flow__image_n4f_mb5_ddc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="hc_admin_appointment_management_compare_with_scheduler_flow__image_n4f_mb5_ddc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/resources-global/_corporate/images/checkmark.png" alt="checkmark"></span>
            </td>

          </tr>
        </tbody>
      </table>