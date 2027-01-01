---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1dc2988f5e8d3f0df20b94c242f8bb1490089b139c3741b9e64d19a55be53d9
title: Interpret Test Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_interpret_audio_test_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_interpret_audio_test_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5af46398fdb9aef2efbbd96648c55454c92eff347ba087a66f18b2b22e6cc501
description: Find out what your Audio and Network Test results mean and what to do next, so that you can fix problems and get ready to take customer calls.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Interpret Test Results

Find out what your Audio and Network Test results mean and what to do next, so that you can fix problems and get ready to take customer calls.

   
| Scenario | What You See | What It Means | What To Do |
| --- | --- | --- | --- |
| All checks show Good | Microphone, speaker, and other local devices show Good. Connection shows a latency value, and voice quality Good. | Your audio devices and connection are ready for calls. | Close the test and set your status to Available. You are ready to take customer calls. |
| Microphone blocked in the browser | The test reports that microphone access is blocked. | The browser doesn't have permission to use your microphone. A disconnected device, a muted microphone, or missing permission can also cause a microphone failure | Allow microphone access for the site in your browser settings. Also check that the device is connected and not muted, and then run the test again. |
| No network connection | The microphone and speaker show Good, but Connection fails. The browser report shows "No connection." | Your device has no network access. The problem is on your local network, not with the telephony service or your audio devices. | Check your network connection or VPN, then retest. If your network is working, ask your admin to check for a firewall or address restriction. |
| Slow or congested network | Audio plays back, but latency is higher (fo example, an extra 700–800 ms). Voice quality is Poor, Mean Opinion Score (MOS) is low, and setup takes about 10 seconds instead of about 3 seconds. | Your network is slow or unstable, which degrades call quality. | Switch to a stronger or wired network and retest. If quality is still poor, download the CSV file and send it to your admin. |
| Firewall blocks the media relay port | The test gets Traversal Using Relays around Network Address Translation (TURN) credentials but never receives the relay acknowledgement. The message reads: Interactive Connectivity Establishment (ICE) relay timed out because TURN relay 3478 UDP was not received. | A firewall or VPN is blocking UDP port 3478, which carries voice traffic. | Ask your admin to work with IT to allow UDP port 3478, and then run the test again. |
| The test fails or voice quality is Poor, and you can't fix it yourself | Your network, firewall, or device settings can cause this problem. The report shows the specific cause. | The CSV file shows whether the cause is the local network, a firewall, or an audio device. | Download the report as a CSV or JSON file, and send it to your admin. After the problems are fixed, run the test again. Before you take customer calls, confirm that all checks show Good. |
| Retest after a fix | The test connects, audio flows, latency returns to normal, and voice quality shows Good. | The problem is resolved. | No action needed. |