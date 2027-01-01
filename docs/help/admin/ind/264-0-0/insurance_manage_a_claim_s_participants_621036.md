---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cdcee88a380ad5cb72f2aedfdda012e295a8586137f2468bc6b20743f4af0745
title: Manage a Claim's Participants
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_manage_a_claim_s_participants_621036.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_manage_a_claim_s_participants_621036.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb3512c52d76dab45d334d505456b1f64224066d925a29117012b4057e8eafb6
description: As a claims adjuster, you have access to essential information about claim participants and can complete tasks related to them.
products:
  - Insurance
release: "264"
---
# Manage a Claim's Participants

As a claims adjuster, you have access to essential information about claim participants and can complete tasks related to them.

- View each participant's account or contact name and their role or roles in the claim.
- Add a participant to a claim.
- Edit participant information, delete a participant, or add details about a participant's injury or involved vehicle. The system administrator can customize actions available for each claim participant role.
- Get contact information for the claim participant.
- View an involved item or injury associated with this claim participant.
- Show or hide all the involved items and involved parties.

![The Participants tab on the Policy UI.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_claimparticipantui_800.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

If you don't see participant information on the Claim record, ask your administrator to configure the Vlocity Claim Participants LWC. If it's already configured, you can add it to the Claim record yourself. See Add the Vlocity Claim Participants LWC to the Claim Record Page.

.

1. On a claim, click the **Claim Participant** tab.
2. Add, edit, or delete claim participants.
    
    To add a participant, click **Add Participant**.
    
    - For participants not yet in the system, choose **Create New Contact**. Add account information and select a **Participant Role**.
    - For participants already in the system, choose **Search Existing Accounts**. Search for and select the participant, select a **Participant Role**, then click **Next**.
    
    To edit a participant, click the dropdown menu for the participant and choose **Edit Participant**. When you edit a participant, you can select additional roles.
    
    To delete a participant, click the dropdown menu for the participant and choose **Delete Participant**. Then click **Delete**.