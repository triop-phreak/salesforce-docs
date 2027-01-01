---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cf6f5d37ea1e011606cc804b4170f3bda30becf07eb2768f31a1913ad444468
title: Grant Record Access for the Cancel Appointment Flow Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_ls_cancel_appointment_action_record_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_ls_cancel_appointment_action_record_access.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9dac403eaf6775cf8ed507bc2c2dd624ed2faade8e29c054cc9ddacfd4f180ec
description: Make sure that users who run the Cancel Appointment flow action have access to the service appointment records that they cancel. The action now verifies the access of the user running the flow to a service appointment before it cancels the appointment. Previously, the action didn't check this access, so users could cancel service appointments that they couldn't otherwise access.
products:
  - Cross Cloud
release: "262"
---
# Grant Record Access for the Cancel Appointment Flow Action

Make sure that users who run the Cancel Appointment flow action have access to the service appointment records that they cancel. The action now verifies the access of the user running the flow to a service appointment before it cancels the appointment. Previously, the action didn't check this access, so users could cancel service appointments that they couldn't otherwise access.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Salesforce Scheduler enabled.

**How:** Review the flows that use the Cancel Appointment action, and confirm that the users who run them have access to the relevant service appointment records. If you can't update a user's access, contact Salesforce Customer Support.

#### See Also

- [_Salesforce Help_: Flow Action: Cancel Appointment](https://help.salesforce.com/s/articleView?id=platform.ls_flowactions_cancel_appointment.htm&type=5&language=en_US)