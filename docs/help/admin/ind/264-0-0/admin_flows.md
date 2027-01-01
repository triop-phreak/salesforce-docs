---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 961d83affd9904dd51881337021153e4d05fbc8395c15f271cbb8ffa7d11bc8b
title: Health Cloud Flows Package (Managed Package Feature)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a9e1336c556156a1e030d6d01aa08aa262c6a65bccf6c02f75aa2f4abbf32e3
description: You can make it easier for call center reps to complete some common tasks by setting up flows they can launch from the Health Cloud console. You can clone the template flows and customize them according to your business processes to help your call center reps handle service requests from patients and members.
products:
  - Health
release: "264"
---
# Health Cloud Flows Package (Managed Package Feature)

You can make it easier for call center reps to complete some common tasks by setting up flows they can launch from the Health Cloud console. You can clone the template flows and customize them according to your business processes to help your call center reps handle service requests from patients and members.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note To install the flows package, you need the Health Cloud Managed Package installed and the Health Cloud permission set assigned.

This package provides three sample flows.

New Appeal

Creates a care request to reconsider a denial of care.

Update Primary Care Physician

Changes the member's primary care provider.

New Card Request

Handles a member's request for a new insurance card.

1. **[Install the Flows Package](https://help.salesforce.com/s/articleView?id=ind.admin_unmanaged_package_flows.htm&release=264.0.0&type=5)**  
    This optional extension package delivers three flows you can customize to help call center workers perform common tasks.
2. **[Create a Service Case Record Type](https://help.salesforce.com/s/articleView?id=ind.admin_create_flow.htm&release=264.0.0&type=5)**  
    Add a health-specific record type to your service case object to store the data that your flow generates.
3. **[Create a Quick Action to Launch the Flow](https://help.salesforce.com/s/articleView?id=ind.admin_create_flow_action.htm&release=264.0.0&type=5)**  
    Help users launch and navigate through workflows using quick actions. Quick actions enable you to perform a series of actions with just a few clicks. You can also create customized quick actions based on the specific needs of your users. Add a quick action to your interface so that users can easily launch your flows.
4. **[Launch the Flow from the Health Cloud Console](https://help.salesforce.com/s/articleView?id=ind.admin_mobilize_flow_action.htm&release=264.0.0&type=5)**  
    Display the action as a button on the Patient Highlights panel so your users can get to it quickly.