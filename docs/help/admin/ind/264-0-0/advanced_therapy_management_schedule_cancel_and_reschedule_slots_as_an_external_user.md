---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bb9a51a98788f646411b5f66455a78f721b3456443ccb52fc72eb0da77caf20
title: Schedule, Cancel and Reschedule Appointment Slots
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/advanced_therapy_management_schedule_cancel_and_reschedule_slots_as_an_external_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.advanced_therapy_management_schedule_cancel_and_reschedule_slots_as_an_external_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 231c930eb89d5c820685f7d9733783a1df6cbea14bbc9a21cc077912c1653e7d
description: Use Multi-Step Scheduling to schedule appointment chains, and reschedule or cancel appointments all at one time.
products:
  - Life Sciences
release: "264"
---
# Schedule, Cancel and Reschedule Appointment Slots

Use Multi-Step Scheduling to schedule appointment chains, and reschedule or cancel appointments all at one time.

Multi-Step Scheduling pulls information from service resources’ availability at the service territories they’re assigned to. The Service Territory Relationships records map service territories where consecutive procedure steps are performed. With all of this information in one centralized place, you can easily find available slots chains.

- **[Schedule Appointments Using Published Slots](https://help.salesforce.com/s/articleView?id=ind.advanced_therapy_management_schedule_appointments_using_published_slots.htm&release=264.0.0&type=5)**  
    Search for published slots and schedule appointments for patients enrolled in a work procedure.
- **[Schedule Appointments When Slots Are Not Published](https://help.salesforce.com/s/articleView?id=ind.advanced_therapy_management_schedule_appointments_when_slots_are_not_published.htm&release=264.0.0&type=5)**  
    In some cases, appointment slots are not published by the service territory. You can still book appointments for the other steps in the procedure. But if no slots aren’t available for the service territory where manufacturing is performed, reach out to the service territory contact for details.
- **[Reschedule a Series of Appointments for an Advanced Therapy](https://help.salesforce.com/s/articleView?id=ind.advanced_therapy_management_reschedule_appointment_chain.htm&release=264.0.0&type=5)**  
    In case of sudden unavailability of enrollees, you can easily reschedule the booked slots. But rescheduling occurs for the entire slot chain, meaning all the appointments that are part of the work procedure are rescheduled.
- **[Partially Reschedule Appointment Slots for an Advanced Therapy](https://help.salesforce.com/s/articleView?id=ind.advanced_therapy_management_partially_reschedule_appointment_slots.htm&release=264.0.0&type=5)**  
    Partially reschedule an appointment series downstream with the work type you want to reschedule.
- **[Cancel a Series of Appointments for an Advanced Therapy](https://help.salesforce.com/s/articleView?id=ind.advanced_therapy_management_cancel_appointment_chain.htm&release=264.0.0&type=5)**  
    Sometimes you can’t reschedule appointments due to unavailability of either the service resources or your enrollees, or both. In such cases, you can cancel the booking entirely.