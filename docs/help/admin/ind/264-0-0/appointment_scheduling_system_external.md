---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9b4f8fcc2c29735486a92eab6a19abb85940d03e795b231f88b9cced98ea372
title: Set Up an External Scheduling System
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/appointment_scheduling_system_external.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.appointment_scheduling_system_external.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afb375d8edcedbd1bba47f1369fb3c170f898420bdfc30cc9596a633377b7549
description: You can book and manage appointments by connecting to an external electronic health record (EHR) system that aligns with Fast Healthcare Interoperability Resources (FHIR). Set up the data required to track open appointment time slots in Salesforce, but don’t duplicate data such as territories and shifts from your external system. Then configure settings for linking Health Cloud to the external scheduling system.
products:
  - Health
release: "264"
---
# Set Up an External Scheduling System

You can book and manage appointments by connecting to an external electronic health record (EHR) system that aligns with Fast Healthcare Interoperability Resources (FHIR). Set up the data required to track open appointment time slots in Salesforce, but don’t duplicate data such as territories and shifts from your external system. Then configure settings for linking Health Cloud to the external scheduling system.

1. **[Add National Provider Identifiers](https://help.salesforce.com/s/articleView?id=ind.configure_npi_for_heathcare_providers.htm&release=264.0.0&type=5)**  
    Intelligent Appointment Management uses a numeric ID to specify a practitioner or facility. In the US, this ID is the National Provider Identifier (NPI), but you can substitute the ID used in your country or region. To record a provider’s ID, create a Healthcare Provider NPI record.
2. **[Configure Identifier Records for External Scheduling](https://help.salesforce.com/s/articleView?id=ind.configure_identifier_records_for_providers_and_patients.htm&release=264.0.0&type=5)**  
    Identifier records map provider, patient, facility, and asset records in Health Cloud to corresponding records in an external scheduling system, such as an electronic health record (EHR) system.
3. **[Learn About Custom Apex Classes for External Scheduling Systems](https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_ehr_custom_apex_class.htm&release=264.0.0&type=5)**  
    Health Cloud provides a default Apex class for connecting with middleware. If your EHR system is a single source system or uses middleware that requires extra configuration to integrate with Salesforce, create a custom Apex class.
4. **[Configure Intelligent Appointment Management Settings for an External Scheduler](https://help.salesforce.com/s/articleView?id=ind.configure_the_appointment_management_settings.htm&release=264.0.0&type=5)**  
    Intelligent Appointment Management requires that you specify a named credential in your settings. You can specify other settings based on which features you use and how you configure your external scheduling system.
5. **[Connect to the External Scheduling System](https://help.salesforce.com/s/articleView?id=ind.connect_to_the_external_scheduling_system.htm&release=264.0.0&type=5)**  
    Specify the REST endpoints that connect Health Cloud to the external scheduling system.