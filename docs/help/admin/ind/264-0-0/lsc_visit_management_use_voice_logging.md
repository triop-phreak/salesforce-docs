---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06ccbd78c4685a9c762804355b2fb9e1b007742964a042acdcf3e63e2e2d7ff7
title: Log Visits with Visit Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_use_voice_logging.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_use_voice_logging.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a6d9edfef43f2e8974d214368c0487db1413215d7ed1bde06a764db5a02d07a
description: Use Visit Agent in the Life Sciences Cloud mobile app to record your healthcare provider (HCP) engagement using voice. On-device transcription fills in the visit record with products discussed, product messages, HCP reactions, presentations, and visit time, even offline.
products:
  - Life Sciences
release: "264"
---
# Log Visits with Visit Agent

Use Visit Agent in the Life Sciences Cloud mobile app to record your healthcare provider (HCP) engagement using voice. On-device transcription fills in the visit record with products discussed, product messages, HCP reactions, presentations, and visit time, even offline.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Life Sciences Cloud mobile app for iOS (iPad)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud and the Agentforce for Life Sciences Cloud add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d75588e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75588e72 ">To use Visit Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75588e72 ">Access Custom Agents permission set, and one of: Life Sciences Field Sales Representative, Life Sciences Key Account Management, or Life Sciences Field Medical permission set based on your role</td>

          </tr>
        </tbody>
      </table>

Before you use Visit Agent, turn on Apple Intelligence on your device. For a list of supported devices, see the [Apple Intelligence system requirements](https://www.apple.com/apple-intelligence/).

When you open the app, the app automatically downloads the Whisper speech-to-text model (about 632 MB). This initial download requires an internet connection. After the download completes, Visit Agent works offline.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_warning.png)

Warning Voice transcription works after your device connects to the internet and downloads the Whisper model. The app downloads the model again after each major update, so make sure that you have internet access for the initial model download.

Visit Agent processes your audio on your device and doesn't store the recording or send data off-device.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Visit Agent supports English only. Dictate your visit notes in English.

Visit Agent fills in fields as a starting point. Before you tap **Save**, review and confirm the entire visit record, including fields that the agent doesn't populate.

1. In the mobile app, from the Home tab, tap the Agentforce icon.
2. Select **Visit Agent** from the agent list.
3. From the list above the chat area, select a recent account.
    
    Before recording starts, Visit Agent automatically loads your territory-aligned product names to improve transcription accuracy.
4. Tap the microphone to start recording.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note When the Whisper model is still downloading, a progress window appears. Wait for the download to complete before recording.
5. Dictate your visit notes.
    
    To improve recognition, speak product names clearly.
6. To pause recording, tap **Pause**. To resume, tap **Continue**.
7. When you finish dictating, tap **Done**.
8. Tap **View Details** to review the transcribed visit record.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_tip.png)
    
    Tip The agent sets the start and end times based on your voice recording. Verify that the time resolved correctly on the review page, especially when you record close to midnight or across time zones. When the time is wrong, correct it before saving.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note HCP Reactions are AI-generated draft summaries — one of three labels (positive, negative, or neutral) — of how a healthcare provider responded to a specific product message during a single visit, inferred on-device from the rep's own spoken account of the conversation matched against the admin-configured product/message catalog. The rep is the source of truth and reviews and edits every reaction before the visit is saved. Audio is not retained, and transcripts aren’t sent off-device for reaction inference. HCP Reactions aren't psychological assessments, predictive scores, medical opinions, or authoritative records of HCP intent, and they're not used by Salesforce systems for downstream decisioning, scoring, targeting, or next-best-action recommendations. Treat them as decision-support drafts only.
9. Review and correct the visit record before saving.
    1. Verify that the products you mentioned appear on the visit.
        
        When a product is missing, enter it yourself.
    2. Verify that the correct product messages are populated based on your recording.
    3. Update the transcription as needed.
    4. Save the visit record.
        
        ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_warning.png)
        
        Warning Save the visit record before you close the agent or clear the chat history. When you close the mobile app or clear the chat before saving, the transcription is discarded. When you return to the agent in the same session, the previous transcription is available.

After you save the visit record, return to the Visit Agent page to log another visit.

**What Visit Agent Populates**

After you stop the voice recording and tap **View Details**, Visit Agent populates these fields on your visit record. Review each field before you save.

 
| Field | Where the Value Comes From |
| --- | --- |
| Account | Carried from the account you selected before recording |
| Products Discussed | Matched from the products in your territory |
| Product Messages | Matched from active messages for each discussed product |
| HCP Reactions | An AI-generated draft label (positive, negative, or neutral) for each product message |
| Presentations Shown | Matched from marketing presentations for discussed products |
| Contact Point Address | Matched from address records for the account |
| Visit Start Time and Visit End Time | Derived from your recording, or your device clock when you don't mention a time |

These values are drafts. Review and correct them before you save.

Enter these fields yourself. Visit Agent doesn't populate them.

- Channel — Face-to-face, Remote, Video, or Phone
- Samples distributed
- Direct to Practitioner requests
- Promotional materials left behind
- Any required custom fields your org uses

**Troubleshooting**

If the agent is turned off in Setup, ask your Salesforce admin to turn it on.

If you see a progress bar when you tap the microphone, the Whisper model is downloading. Connect your device to the internet to complete the download.

If you see a Loading Model message when you open the agent, the model is loading into memory. Wait a moment for the model to load.

When your recording is unclear or the agent doesn't recognize any products, the review page shows only your account. Enter the remaining fields manually and tap **Save**.

When you close the agent or go to another page before stopping the recording, the mobile app discards the audio and doesn't save anything to the visit record. Start a new session when you're ready.