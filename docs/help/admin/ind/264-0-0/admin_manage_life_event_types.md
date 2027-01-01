---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b25855508dd5b2fcf649beb4b9e062dfe164689502f7c07a0c01500b1496484d
title: Manage Life Events (Managed Package Feature)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_manage_life_event_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_manage_life_event_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 946f3023283aca491cbd31794ebc6d77adbe84bc4df26b08a71956fea996125f
description: Capture events and milestones in a patient’s life with Life Events. You can create custom life event types, activate or deactivate them, and make them unique. You also can hide sensitive life event types, change the default icons that represent the life event types, and choose the details your users see when they hover over a life event.
products:
  - Health
release: "264"
---
# Manage Life Events (Managed Package Feature)

Capture events and milestones in a patient’s life with Life Events. You can create custom life event types, activate or deactivate them, and make them unique. You also can hide sensitive life event types, change the default icons that represent the life event types, and choose the details your users see when they hover over a life event.

The Life Events component shows life events in the patient’s person account record page. Let’s look at Charles Green, a patient at StayHealthy Clinic. Charles was diagnosed with high blood pressure in 2016. In 2021, a few months after his retirement, Charles underwent bypass surgery. To capture these events, Harryette Randall, the admin at StayHealthy Clinic, creates an event for High Blood Pressure under event type Diagnosis. Next, she creates a custom event type picklist value called “Surgery” to capture Charles’ coronary bypass surgery. To provide more insight into Charles’ life, Harryette adds events under event types Marriage, Relocation, Retirement, and so on.

![Life Events component on Charles Green's person account record page that captures events like his marriage, relocation, diagnosis, retirement, and surgery.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/life_events_intro.png)

- **[Display a Patient’s Life Events](https://help.salesforce.com/s/articleView?id=ind.admin_config_life_events.htm&release=264.0.0&type=5)**  
    Add the Person Life Event component to your custom Account record page to give care team members an at-a-glance view of their patient’s life events to help them identify a care plan tailored to the patient’s condition and life events.
- **[Customize Event Types and Mark Events as Unique](https://help.salesforce.com/s/articleView?id=ind.admin_create_event_type.htm&release=264.0.0&type=5)**  
    To get a complete view of your patients’ health, add major events that shape their journey. If the default event types don’t address your needs, you can create additional event types, such as job loss, divorce, or chronic stress. You can also mark certain events as unique, and deactivate or reactivate the event types as needed.
- **[Personalize Life Events with Custom Icons](https://help.salesforce.com/s/articleView?id=ind.admin_use_slds_icons.htm&release=264.0.0&type=5)**  
    You can change the default icon associated with a life event type. Upload an SVG file to replace the icon.
- **[Choose the Life Event Details to Show on Hover](https://help.salesforce.com/s/articleView?id=ind.admin_event_details_on_hover.htm&release=264.0.0&type=5)**  
    When you hover over a life event, an expanded lookup card displays the key fields from the event record. You can customize the associated compact layout and choose the fields that you want to show in the expanded lookup card.
- **[Hide Sensitive Life Event Types](https://help.salesforce.com/s/articleView?id=ind.admin_hide_events.htm&release=264.0.0&type=5)**  
    At times, it’s inappropriate to mention a life event because the patient hasn’t yet experienced or isn’t likely to experience that life event. When you hide a life event type, it doesn’t appear on the Life Events component until you add a life event of that type for the patient.