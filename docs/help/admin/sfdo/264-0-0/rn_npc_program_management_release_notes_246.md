---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef04f6f1730411440c46a366975c2ca2a82e0a0d5a20b025d3dacb82826e21e0
title: Nonprofit Cloud for Program Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/rn_npc_program_management_release_notes_246.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.rn_npc_program_management_release_notes_246.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ff179253aa0ebb981b45e882c3e6756478facba84be2b4521d9f52012a292ba
description: Use the Participant Profile page to gain insights into your participant’s details. Use field sets to view additional benefit-specific details while tracking their attendance. With the enhanced workflow to add participants to a benefit schedule, you can now easily distinguish participants added to a schedule versus participants added to individual sessions. Remove benefit participants from a benefit schedule with the new API.
products:
  - Education
release: "264"
---
# Nonprofit Cloud for Program Management

Use the Participant Profile page to gain insights into your participant’s details. Use field sets to view additional benefit-specific details while tracking their attendance. With the enhanced workflow to add participants to a benefit schedule, you can now easily distinguish participants added to a schedule versus participants added to individual sessions. Remove benefit participants from a benefit schedule with the new API.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-sfdo_release_notes_238_246-264-0-0-production-enus/091a5a7b-c926-4b19-9c99-9d95a1df8562/images/icon_note.png)

Note

This release is in preview. Features described in this document don't become generally available until the latest general availability date that Salesforce announces for this release. Before then, and where features are noted as beta, pilot, or developer preview, we can't guarantee general availability within any particular time frame or at all. Make your purchase decisions only on the basis of generally available products and features. Linked documentation might not include the new features or the links in these release notes might not work yet.

- **[Get a 360-Degree View of a Participant Profile](https://help.salesforce.com/s/articleView?id=sfdo.rn_npc_pm_get_a_360-degree_view_of_a_participant_profile.htm&release=264.0.0&type=5)**  
    Gain insights about a participant by using the new Participant Profile page, which can be accessed from an Account record. This page gives program managers a single place to view a participant's personal details, their upcoming and used benefit disbursements, interaction summaries, associated complaints and alerts, and more.
- **[Track Additional Details for a Benefit Participant With Field Sets](https://help.salesforce.com/s/articleView?id=sfdo.rn_npc_pm_track_additional_details_for_a_benefit_participant_with_field_sets.htm&release=264.0.0&type=5)**  
    Review benefit-specific additional details while tracking participant attendance by using custom fields in field sets on the Benefit Disbursement object. For example, if you’re running a counseling session, you can capture additional details such as participants' mental health, any prior experience of attending such workshops, and so on.
- **[Distinguish Benefit Schedule Participants from Benefit Session Participants](https://help.salesforce.com/s/articleView?id=sfdo.rn_npc_pm_distinguish_benefit_schedule_participants_from_benefit_session_participants.htm&release=264.0.0&type=5)**  
    Use Benefit Schedule Assignment records to identify participants added to a benefit schedule. Program managers, service providers, and volunteers can use this information to distinguish between participants added to a benefit schedule versus a benefit session and to better plan logistics for a schedule.
- **[Remove Participants from Every Benefit Session on a Benefit Schedule at Once](https://help.salesforce.com/s/articleView?id=sfdo.rn_npc_pm_remove_participants_from_every_benefit_session_on_a_benefit_schedule_at_once.htm&release=264.0.0&type=5)**  
    You can now remove participants from future benefit sessions in a benefit schedule by using the `Remove participants from schedule` API, and avoid the painstaking task of removing them individually from each benefit session. When you run the API, the participant's related Benefit Disbursement records are deleted, and the Benefit Schedule Assignment records are updated to indicate their participation end date for that benefit.
- **[Expose Benefit Schedule Assignment to Experience Cloud Site Users](https://help.salesforce.com/s/articleView?id=sfdo.rn_npc_pm_expose_benefit_schedule_assignment_to_experience_cloud_site_users.htm&release=264.0.0&type=5)**  
    Let external users, such as service providers, beneficiaries, and volunteers, access the new Benefit Schedule Assignment object along with other Program Management and Case Management objects in an Experience Cloud site.
- **[Efficiently Collaborate with Stakeholders by Sharing Program-Related Records](https://help.salesforce.com/s/articleView?id=sfdo.rn_npc_pm_efficiently_collaborate_with_stakeholders_using_manual_sharing_of_records.htm&release=264.0.0&type=5)**  
    Program managers can now share Program and Program Enrollment records with selected users with the Share button on records.
- **[Nonprofit Cloud Program Management New and Changed Objects](https://help.salesforce.com/s/articleView?id=sfdo.rn_npc_pm_new_and_changed_objects.htm&release=264.0.0&type=5)**  
    Do more with the new and updated Program Management objects.
- **[New and Changed Connect APIs](https://help.salesforce.com/s/articleView?id=sfdo.rn_npc_pm_new_and_changed_connect_apis.htm&release=264.0.0&type=5)**  
    Connect REST APIs help customers, partners, and ISVs integrate with Salesforce software and UIs.