---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc77f68a6bc0e0d04f2ccc2f02837c470ee6e700fbb5f5f5c73d2616a74022a0
title: Set Up Your Back-End Scheduling System
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/appointment_scheduling_system.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.appointment_scheduling_system.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d20379e9001390d1fd6fd7744d222d97a0bc7f166615fce0a9d66a765f29523c
description: Intelligent Appointment Management uses data such as provider availability when you book and manage patient appointments. You can store this data in Salesforce Scheduler or in an external scheduling system.
products:
  - Health
release: "264"
---
# Set Up Your Back-End Scheduling System

Intelligent Appointment Management uses data such as provider availability when you book and manage patient appointments. You can store this data in Salesforce Scheduler or in an external scheduling system.

- **[Create a Named Credential for Scheduling](https://help.salesforce.com/s/articleView?id=ind.create_a_named_credential.htm&release=264.0.0&type=5)**  
    Create a named credential for your back-end scheduling system. You can use the same named credential for both an external scheduling system and Salesforce Scheduler.
- **[Create Work Type Code Set Bundles for Scheduling](https://help.salesforce.com/s/articleView?id=ind.create_work_type_code_set_bundle_records.htm&release=264.0.0&type=5)**  
    When you set up Intelligent Appointment Management, work type code set bundles map visit types to code set bundles, which describe the work in the scheduling system.
- **[Set Up Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=ind.appointment_scheduling_system_salesforce_scheduler.htm&release=264.0.0&type=5)**  
    You can book and manage patient appointments by using Salesforce Scheduler with Intelligent Appointment Management. Set up the data required to schedule providers and assets, such as service territories and resources, shifts and operating hours, and engagement channels.
- **[Set Up an External Scheduling System](https://help.salesforce.com/s/articleView?id=ind.appointment_scheduling_system_external.htm&release=264.0.0&type=5)**  
    You can book and manage appointments by connecting to an external electronic health record (EHR) system that aligns with Fast Healthcare Interoperability Resources (FHIR). Set up the data required to track open appointment time slots in Salesforce, but don’t duplicate data such as territories and shifts from your external system. Then configure settings for linking Health Cloud to the external scheduling system.