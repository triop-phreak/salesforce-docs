---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1258458518a6563679e817eb6a1d049652d53508040481c0bd71bdd977ef5f05
title: Admin Setup for Einstein Activity Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_eac_admin_setup_for_einstein_activity_capture.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_eac_admin_setup_for_einstein_activity_capture.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3df3c160b32dc25a903016ea07c5857fcd8e9132f5843ba51d984db4cceaf0e
description: Give users access to Einstein Activity Capture. Connect your company’s email and calendar applications to Salesforce, and create a configuration that controls how data moves between applications.
products:
  - Financial Services
release: "264"
---
# Admin Setup for Einstein Activity Capture

Give users access to Einstein Activity Capture. Connect your company’s email and calendar applications to Salesforce, and create a configuration that controls how data moves between applications.

1. **[Enable Einstein Activity Capture for Financial Services Cloud](https://help.salesforce.com/s/articleView?id=ind.fsc_eac_enable_einstein_activity_capture_for_financial_services_cloud.htm&release=264.0.0&type=5)**  
    Give users access to Einstein Activity Capture so that they can connect their email and calendar applications to Salesforce.
2. **[Create a Configuration to Sync Events as Interactions](https://help.salesforce.com/s/articleView?id=ind.fsc_eac_create_a_configuration_to_sync_events_as_interactions.htm&release=264.0.0&type=5)**  
    Einstein Activity Capture configurations define how data flows from the connected accounts to Salesforce. Review the default sync settings and change the settings, if necessary. After you have enabled Einstein Activity Capture for Financial Services Cloud, all references to events in the configuration UI, depending on the context, means interactions.
3. **[Create Interaction Participants](https://help.salesforce.com/s/articleView?id=ind.fsc_eac_create_ips_automatically.htm&release=264.0.0&type=5)**  
    Enable the Create Interaction Participants Automatically setting, and assign a default participant role to create interaction participants automatically after an interaction sync. Interaction participants are created for meeting attendees who are Salesforce users, excluding the attendee who is the meeting owner.