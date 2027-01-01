---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d452bdbdb80d873839c773f645d55715822ff987a761091834a9713a190c6b7c
title: Embedded Appointment Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/rss_snapins_appointment_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.rss_snapins_appointment_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f15bec3d1f4c9932c304df4d67e3c93721a02aa3ed134366c510d9658cef7894
description: The embedded Appointment Management component allows users to schedule, modify, or cancel an appointment.
products:
  - Experiences
release: "264"
---
# Embedded Appointment Management

The embedded Appointment Management component allows users to schedule, modify, or cancel an appointment.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_important.png)

Important

Legacy Embedded Appointment Management is scheduled for [retirement](https://help.salesforce.com/s/articleView?id=002521428&type=1&language=en_US) on June 17, 2025. You can continue using this product until then. After the retirement, use Appointment Assistant in Field Service, which offers many similar features.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_tip.png)

Tip

- Make sure to set up Field Service, build the flows you need, and install the Salesforce Field Service managed package before adding this component to your site pages.
- Remove the Embedded Chat component from the site pages where you want to use this component. You can use one embedded component per page.

1. Select the embedded Appointment Management component in the page that you’re configuring.
2. In the property editor, configure the properties for the component:
    
     
    | Property | Details |
    | --- | --- |
    | Embedded Service Deployment | Select an embedded Appointment Management deployment. |
    | Logged In Button Label | Enter a label for the appointment manager when users are logged in. The default label is Book Appointment. |
    | Logged Out Button Label | Enter a label for the appointment manager when users aren’t logged in. The default label is Log In and Book Appointment. |
    | Button Loading Message | Enter a label for the appointment manager when the flow is loading. The default label is Loading.... |