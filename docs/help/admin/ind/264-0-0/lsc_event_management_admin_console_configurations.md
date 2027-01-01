---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 617113bb63a7774e4a026018f091334e9cc7cbb7f331d117917caf57a9d8340d
title: Event Management Admin Console Configurations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_admin_console_configurations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_admin_console_configurations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e37077c22a1e7632ea30e9c51fa1e1511f9bbd68a13ed07613683c67ef590b3
description: Set up profile-level and org-wide Admin Console settings for Event Management. Define the business hours for your org and learn about the batch jobs that support the event management processes.
products:
  - Life Sciences
release: "264"
---
# Event Management Admin Console Configurations

Set up profile-level and org-wide Admin Console settings for Event Management. Define the business hours for your org and learn about the batch jobs that support the event management processes.

- **[Configure Profile-Level Settings for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_profile_level_settings.htm&release=264.0.0&type=5)**  
    To define event management configurations, compliance checks, participant search, and eligibility criteria, set up the event management Admin Console settings. You can apply the settings to a specific profile or the entire org.
- **[Configure Org-Wide Settings for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_org_wide_settings.htm&release=264.0.0&type=5)**  
    Configure the Admin Console settings, such as transaction and logistics rules, that apply universally in your Salesforce org.
- **[Event Type Mappings](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_event_type_mappings.htm&release=264.0.0&type=5)**  
    Streamline event workflows by mapping managed event record types to managed event types. When users select a record type during Managed Event record creation, the system automatically populates the Managed Event Type lookup field, eliminating redundant data entry.
- **[Participant Type Mappings](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_participant_type_mappings.htm&release=264.0.0&type=5)**  
    Autopopulate fields in the Managed Event Participant record when you add a participant to an event, based on the Managed Event Participant record type you specify in the custom related list for event participants. The system derives the values from the event management participant type that the record type is mapped to, and updates the Record Type, Event Management Participant Type, Event Management Participant Role, and Event Management Participant Type Role Mapping fields in the Managed Event Participant record.
- **[Configure Business Hours for Events](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_business_hours_for_events.htm&release=264.0.0&type=5)**  
    As a prerequisite, set up business hours for your organization. You can choose to create standard business hours or custom ones that are specific to your unique requirements.
- **[Event Management Batch Jobs](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_batch_jobs.htm&release=264.0.0&type=5)**  
    Run automated batch jobs to align event products with subject products, calculate expenses against monetary caps, and share provider activity goals based on activity plan type.