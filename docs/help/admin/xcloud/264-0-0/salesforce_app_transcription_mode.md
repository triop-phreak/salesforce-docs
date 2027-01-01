---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94f8e28b3c6a615b5548820a3e7bd0533d39c82c6638678740e94f067e584810
title: Configure Transcription Mode
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_transcription_mode.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_transcription_mode.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 287614a52d859499f761a35e28c92d4b6d0b774391be23b0a4d0839dba398d9d
description: Choose how the Salesforce mobile app transcribes audio for In-Person Meeting Assistant and Post-Meeting Voice Notes. You can select cloud-based transcription, on-device transcription, or a hybrid approach at the org level.
products:
  - Mobile App Mobile App Mobile App
  - Cross Cloud Cross Cloud Cross Cloud
release: "264"
---
# Configure Transcription Mode

Choose how the Salesforce mobile app transcribes audio for In-Person Meeting Assistant and Post-Meeting Voice Notes. You can select cloud-based transcription, on-device transcription, or a hybrid approach at the org level.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise, Performance, Unlimited, </strong>and<strong> Agentforce 1 Sales </strong>Editions.</td></tr></tbody></table>

## Transcription Mode Options

In-Person Meeting Assistant captures customer conversations and converts them into transcripts. Select the mode that best aligns with your organization's connectivity needs, device fleet, and accuracy requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17346e73"><strong>Mode</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17346e77"><strong>How It Works</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17346e81"><strong>Connectivity &amp; Device Behavior</strong></th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Mode" class="slds-cell-wrap" style="vertical-align:top;" headers="d17346e73 "><strong>Hybrid (Cloud + On-Device)</strong></td>

            <td data-label="How It Works" class="slds-cell-wrap" style="vertical-align:top;" headers="d17346e77 ">Evaluates connectivity when a recording session starts. Uses Cloud AI if the
              device is online at the start of the session, or On-Device AI if the device is
              offline at the start.</td>

            <td data-label="Connectivity &amp; Device Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d17346e81 ">
              <ul>
                <li>Evaluated once at the beginning of the session. It does not switch modes
                  mid-session.</li>

                <li>If a cloud connection fails before the session establishes, it falls back to
                  on-device transcription once on supported devices.</li>

                <li>Downloads on-device AI models after first login on qualified devices
                  only.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Mode" class="slds-cell-wrap" style="vertical-align:top;" headers="d17346e73 "><strong>Cloud Only</strong></td>

            <td data-label="How It Works" class="slds-cell-wrap" style="vertical-align:top;" headers="d17346e77 ">Sends audio to Salesforce’s cloud speech service for transcription during the
              session.</td>

            <td data-label="Connectivity &amp; Device Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d17346e81 ">
              <ul>
                <li>Requires an active internet connection to start and maintain a session.</li>

                <li>Does not download on-device AI models and has no on-device backup.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Mode" class="slds-cell-wrap" style="vertical-align:top;" headers="d17346e73 "><strong>On-Device Only</strong></td>

            <td data-label="How It Works" class="slds-cell-wrap" style="vertical-align:top;" headers="d17346e77 ">Runs transcription and speaker separation directly on the user's mobile
              device.</td>

            <td data-label="Connectivity &amp; Device Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d17346e81 ">
              <ul>
                <li>Works completely offline; audio never leaves the device.</li>

                <li>Requires downloading AI models to the device and meeting specific hardware and
                  language requirements.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_important.png)

Important

- Mode changes apply starting with the user's next session after restarting the Salesforce mobile app.
- If an internet connection drops during an active Cloud Only or Hybrid session, the session ends immediately. The app does not switch to on-device transcription mid-session.

## Set Up Your Organization's Transcription Mode

To use Hybrid or Cloud Only modes, ensure your org is provisioned for the cloud speech service.

- 1. From **Setup**, in the Quick Find box, enter Salesforce Mobile App, and then select **Salesforce Mobile App**.
    2. Navigate to the **Transcription for Meetings** section.
    3. Select your preferred option: Hybrid (Cloud + On-Device), Cloud Only, or On-Device Only
    4. Save your changes.

![Transcription for meetings section in Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/salesforce_app/images/transcription_mode.png)

## On-Device Transcription Requirements

When using On-Device Only (or Hybrid while offline), the app checks device compatibility at the start of the session.

- **Supported iOS Devices:** iPhones (excluding iPhone SE) as well as iPads with an M4 chip or newer.
- **Supported Android Devices:** Android 13 or later with at least 6 CPU cores and 6 GB/8 GB of RAM.
- **Supported Languages:** Supports 22 languages. See [In-Person Meeting Assistant](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_transcription.htm&type=5&language=en_US) for more information on supported languages.