---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6704e7fee831f8754256ba2e1d510894fe2cea76bc023673c33bae5e460e0ab7
title: Add More Context to Service Plans with Messaging Session and Voice Call Record Grounding
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_sp_mvg.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sp_mvg.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e199a6f02d33b2dc60dae26d902a00d5a485ef8ad16c3d2c48fb4eecc569aa4
description: Enhance the accuracy and details of service plans by grounding Service Assistant in Messaging Session and Voice Call records. When these records are attached to a case, Service Assistant analyzes the transcripts to create a case summary that summarizes what took place in the conversation and drafts a service plan that continues from where the conversation ended. The grounding process boosts rep productivity by ensuring the service plan continues exactly from where the prior interaction left off and avoids repeating steps and manual context gathering.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Add More Context to Service Plans with Messaging Session and Voice Call Record Grounding

Enhance the accuracy and details of service plans by grounding Service Assistant in Messaging Session and Voice Call records. When these records are attached to a case, Service Assistant analyzes the transcripts to create a case summary that summarizes what took place in the conversation and drafts a service plan that continues from where the conversation ended. The grounding process boosts rep productivity by ensuring the service plan continues exactly from where the prior interaction left off and avoids repeating steps and manual context gathering.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Einstein for Service, Agentforce for Service, and Agentforce 1 editions.

**When:** This feature was originally released on December 18, 2025. We’ve included it in the Spring '26 Release Notes to increase the visibility of the feature.

**Who:**

- To set up Messaging Session and Voice Call record grounding for Service Assistant, Salesforce admins need the Service Planner Builder permission set.
- To ground service plans in Messaging Session or Voice Call records, the ServicePlanner User needs the Conversation Grounding Access custom permission set that has these permissions.
    - App permission: Access Conversations Entries, View All Voice and Video Calls
    - Messaging Session object permission: Read, View All Records
- To view Messaging Session or Voice Call information in a service plan, service reps need the Service Planner User permission set.

**Why:** By automatically grounding the case summary and service plan in the related conversation transcript, Service Assistant limits the need for service reps to manually review and synthesize the Messing Session or Voice Call record. In addition, the service plan starts from where the original conversation ended, which speeds up case resolution and prevents the duplication of resolution steps already taken the conversation.

![Messaging session grounding example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/rn_sp_mvg.png)

**How:** Assign your users the required permissions and then turn on **Messaging and Voice record grounding** in the Case tab of the Service Assistant Setup page.

![Related record grounding Setup page toggle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/rn_sp_msg_voice_setup_page.png)

#### See Also

- [_Salesforce Help_: Grounding Service Assistant with Related Records](https://help.salesforce.com/s/articleView?id=service.sp_mvg.htm&language=en_US)
- [_Salesforce Help_: Set Up Related Record Grounding](https://help.salesforce.com/s/articleView?id=service.sp_mvg_setup.htm&language=en_US)