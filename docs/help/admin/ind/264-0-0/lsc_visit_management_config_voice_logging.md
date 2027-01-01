---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 452e29db6cce30bda928298f0548d34c0427fa96caca114c0192a807eb4b0f6a
title: Set Up Voice-Based Visit Logging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_config_voice_logging.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_config_voice_logging.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f5c3850f1d5a92bd1a1845d28141ec455ab5c5b95b04fbdcf9715a7719aa259
description: Set up Visit Agent for field reps to record healthcare provider (HCP) engagement details by voice in the Life Sciences Cloud mobile app. Visit Agent uses on-device speech-to-text to populate visit records offline.
products:
  - Life Sciences
release: "264"
---
# Set Up Voice-Based Visit Logging

Set up Visit Agent for field reps to record healthcare provider (HCP) engagement details by voice in the Life Sciences Cloud mobile app. Visit Agent uses on-device speech-to-text to populate visit records offline.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Life Sciences Cloud mobile app for iOS (iPad)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud and the Agentforce for Life Sciences Cloud add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d102249e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102249e68 ">To set up Visit Agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102249e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102249e68 ">To assign Visit Agent to users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102249e68 ">Access Custom Agents permission set</td>

          </tr>
        </tbody>
      </table>

Before you set up Visit Agent, verify that your org has the Life Sciences Cloud license and the **AgentforceForLifeSciencesCloudAddOn** add-on license.

Field reps turn on Apple Intelligence on their devices before they use Visit Agent. For a list of supported devices, see the [Apple Intelligence system requirements](https://www.apple.com/apple-intelligence/).

When a field rep logs in after you turn on Visit Agent, the app automatically downloads the Whisper speech-to-text model (about 632 MB). This initial download requires an internet connection. After the download completes, Visit Agent works offline.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Visit Agent supports English only. Tell field reps to dictate in English.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_warning.png)

Warning Voice transcription works only after the device connects to the internet and downloads the Whisper model. Field reps can still use Visit Agent chat while the app downloads the model. Because the app downloads the model again after a major update, make sure that field reps have internet access during setup and after each update.

1. From Setup, in the Quick Find box, enter Life Sciences for Customer Engagement Setup, and then select **Set Up Custom Agents**.
2. In the Set Up Custom Agents section, turn on Visit Agent.
3. Select **Assign Permissions to Users** and assign the Access Custom Agents permission set to the field reps who use Visit Agent.

Field reps tap the Agentforce icon in the Life Sciences Cloud mobile app and select **Visit Agent** to start recording.

To learn how Visit Agent processes and captures visit data, see [How Visit Agent Works](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_visit_agent_overview.htm&release=264.0.0&type=5 "Visit Agent uses on-device speech-to-text transcription to capture healthcare provider (HCP) engagement details and auto-populate visit records. No internet connection required. Before deploying Visit Agent for your field reps, review how data processing, territory priming, privacy handling, and group visit limitations work."). For field rep instructions, see [Log Visits with Visit Agent](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_use_voice_logging.htm&release=264.0.0&type=5 "Use Visit Agent in the Life Sciences Cloud mobile app to record your healthcare provider (HCP) engagement using voice. On-device transcription fills in the visit record with products discussed, product messages, HCP reactions, presentations, and visit time, even offline.").