---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4a7150d236913eda718b279bdceb495eb2ab1a911dced4cb53ea0e44a83738e
title: Enable Learners to Schedule Appointments Via Self-Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_rn_enable_leaners_self_service_242.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_rn_enable_leaners_self_service_242.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f06ccedf69d24a8b5284bde3f432a70d69bf525b43788cd6875cd8bc541ee0d
description: Configure learners as Experience Cloud users to grant them access to a preconfigured self-service portal to schedule appointments, on desktop or mobile. When learners and staff log in to the portal, they get a comprehensive view of their schedule, and see their past and upcoming appointments. From that portal, they can choose topics, time slots, appointment channels, and teams or team members for appointments. If you configure video calls with AWS Chime, learners can also start virtual appointments directly from there.
products:
  - Education
release: "264"
---
# Enable Learners to Schedule Appointments Via Self-Service

Configure learners as Experience Cloud users to grant them access to a preconfigured self-service portal to schedule appointments, on desktop or mobile. When learners and staff log in to the portal, they get a comprehensive view of their schedule, and see their past and upcoming appointments. From that portal, they can choose topics, time slots, appointment channels, and teams or team members for appointments. If you configure video calls with AWS Chime, learners can also start virtual appointments directly from there.

**Where**: This change applies to Lightning Experience in Performance, Enterprise, Unlimited, and Developer editions where the Education Cloud license is enabled.

**Who**: Only users with the Education Cloud Objects and Components permission set can configure appointment data for the learners portal. Only users with the Education Cloud for Experience Cloud Access permission set can access the portal.

**How**:

- Set up all appointment data using Education Cloud objects.
- To add users to the learners portal, go to the All Sites page in Setup.
- To grant learners access to their appointment records, go to the Settings page under Digital Experiences in Setup.
- To create your own portal on Experience Cloud instead of using the preconfigured one, go to the All Sites page in Setup.

See Also:

- [Set Up Appointment Data](https://help.salesforce.com/s/articleview?id=sfdo.ec_set_up_appointment_data.htm)
- [Manage the Appointment Experience in Education Cloud](https://help.salesforce.com/s/articleview?id=sfdo.ec_manage_appt_exp.htm)