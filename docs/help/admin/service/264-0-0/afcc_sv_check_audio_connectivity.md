---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47dc88b7dce82eabdc8059ebfde7cddf69f62166cd3f3acddebd4ac3f9b0958a
title: Check Audio and Connectivity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_check_audio_connectivity.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_check_audio_connectivity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d56c027245dc7532ec306f18750c44dbaf778996b0ca02664e68bde80e79ada7
description: As a rep, you can run into problems with your headset, microphone, or network connection, such as VPN or firewall blockers. Use the Audio and Network Test to check your audio devices and network connection before a live customer call. This helps prevent dropped calls and ensures good audio quality.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Check Audio and Connectivity

As a rep, you can run into problems with your headset, microphone, or network connection, such as VPN or firewall blockers. Use the Audio and Network Test to check your audio devices and network connection before a live customer call. This helps prevent dropped calls and ensures good audio quality.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

You can run this test even when your status is Offline.

1. From the console, click the **Settings** icon.
2. Make sure your browser allows microphone access. If it doesn't, allow access for the site in your browser settings.
    
    ![Allow microphone access for your browser.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_mic_access.png)
3. Scroll down to the Audio and Network Test section, and click **Test Audio and Network**.
4. Say something, and listen for the playback.
5. The test checks your microphone, speaker, and network connectivity. If all checks show Good, you're ready to take customer calls.
    
    ![Results from the audio and network test.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/agentforce_contact_center/afcc_sv_audio_test_result.png)
6. If the test fails or shows poor connection quality, download the CSV file. The file has technical details about your connection. Send the CSV file to your admin so that they can fix the issues before you take customer calls.

- **[Interpret Test Results](https://help.salesforce.com/s/articleView?id=service.afcc_sv_interpret_audio_test_results.htm&release=264.0.0&type=5)**  
    Find out what your Audio and Network Test results mean and what to do next, so that you can fix problems and get ready to take customer calls.