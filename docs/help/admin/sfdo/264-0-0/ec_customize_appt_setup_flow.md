---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d26a4879ab62a0dca8523cbb0854103c301d16988605dd4f5170adf0ce83d185
title: Customize the Self-Service Appointment Setup Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_customize_appt_setup_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_customize_appt_setup_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e902bb8d47ada18df0654d4db0ff0f8a0e86f637d8cbdb3ed61fd9f8a146d1c8
description: Salesforce provides the EDUScheduler Omniscript that you can customize in a user-friendly, click-based interface to offer a rich, personalized self-service appointment experience to your staff and learners.
products:
  - Education
release: "264"
---
# Customize the Self-Service Appointment Setup Flow

Salesforce provides the EDUScheduler Omniscript that you can customize in a user-friendly, click-based interface to offer a rich, personalized self-service appointment experience to your staff and learners.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

The Omniscript retrieves data to display on the pages of the appointment setup flow from the learner’s records. For example, the list of available staff members come from who’s assigned to the learner’s case record.

For information about customizing Omnistudio components, see [Use Omnistudio with Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_considerations_for_using_omnistudio_with_education_cloud.htm&release=264.0.0&type=5 "Get prepared to use Omnistudio with Education Cloud.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note The SetMinsPriorToJoining step of the Omniscript represents the earliest that attendees can join an appointment, using values from the service appointment. If you edit that value on the script, make sure to enter a number of minutes in quotes.