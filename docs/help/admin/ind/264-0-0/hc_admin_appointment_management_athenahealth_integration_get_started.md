---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a18be1ab0ee3549cc9f9b5157fed9c8cdc5d92cd370e7e9de6e8f66553f14b0
title: Get Started with the athenahealth Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_athenahealth_integration_get_started.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_athenahealth_integration_get_started.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40a72060f357e816a66254c5c21b5495fa56ad4d90ef0dcb197f4625c1e46de4
description: Connect to athenahealth systems by enabling the MuleSoft athenahealth Integration Client and Appointment Scheduling Integration App. Set up athenahealth as an external back-end scheduling system to manage provider availability and patient appointments efficiently.
products:
  - Health
release: "264"
---
# Get Started with the athenahealth Integration

Connect to athenahealth systems by enabling the MuleSoft athenahealth Integration Client and Appointment Scheduling Integration App. Set up athenahealth as an external back-end scheduling system to manage provider availability and patient appointments efficiently.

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

- [Get Started with Intelligent Appointment Management](https://help.salesforce.com/s/articleView?id=ind.hc_appointment_management_get_started.htm&release=264.0.0&type=5 "Before you can use Intelligent Appointment Management, set up Provider Search and verify that the Care Provider Searchable Field records are populating correctly. Next, set up the users who schedule appointments for patients, such as call center agents and coordinators. Then, create the records you need to connect patients to the right provider. After these steps are complete, configure your back-end scheduling system to view appointment slots.")
    
    Before you can use Intelligent Appointment Management and the athenahealth integration, set up Provider Search and verify that the Care Provider Searchable Field records are populating correctly. Next, set up the users who schedule appointments for patients, such as call center agents and coordinators. Then, create the records you need to connect patients to the right provider. After these steps are complete, configure your back-end scheduling system to view appointment slots.
- [Prepare System Integrations](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_prepare_system_integrations.htm&release=264.0.0&type=5 "For integrated appointment scheduling, connect athenahealth to Health Cloud. This requires enabling the athenahealth Integration Client and configuring the Appointment Scheduling Integration App for seamless data management.")
    
    To connect to athenahealth systems, enable the MuleSoft athenahealth Integration Client and Appointment Scheduling Integration apps.
- [Set Up an External Scheduling System](https://help.salesforce.com/s/articleView?id=ind.appointment_scheduling_system_external.htm&release=264.0.0&type=5 "You can book and manage appointments by connecting to an external electronic health record (EHR) system that aligns with Fast Healthcare Interoperability Resources (FHIR). Set up the data required to track open appointment time slots in Salesforce, but don’t duplicate data such as territories and shifts from your external system. Then configure settings for linking Health Cloud to the external scheduling system.")
    
    Intelligent Appointment Management uses data such as provider availability when you book and manage patient appointments. You can fetch this data from an external scheduling system.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note

When you connect to external scheduling systems, you must create identifier records. These records map provider, patient, facility, and asset records in Health Cloud to corresponding records in an external scheduling system. For facility identifier records (athenahealth departments), you must include the practice ID and department ID in this format: `ah-practice.id=xxx__sep__ah-department.id=xxx`.

#### See Also

- [Configure Identifier Records for External Scheduling](https://help.salesforce.com/s/articleView?id=ind.configure_identifier_records_for_providers_and_patients.htm&release=264.0.0&type=5 "Identifier records map provider, patient, facility, and asset records in Health Cloud to corresponding records in an external scheduling system, such as an electronic health record (EHR) system.")