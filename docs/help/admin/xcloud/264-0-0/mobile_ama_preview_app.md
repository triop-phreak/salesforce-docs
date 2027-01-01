---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99201590884678ca2437682f80233b803c12bd8319e7c8d5ea3e97f191997640
title: Preview Your App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mobile_ama_preview_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mobile_ama_preview_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 836b67c34597715abb2b2f79d2012dd7e5cf395680127c44263513c5947531b4
description: Preview your agentic mobile app directly inside the designer or on a physical iOS or Android device to test native functionality, hardware access, and real-time agent workflows.
release: "264"
---
# Preview Your App

Preview your agentic mobile app directly inside the designer or on a physical iOS or Android device to test native functionality, hardware access, and real-time agent workflows.

Before attempting to preview on a mobile device, make sure you're meeting these prerequisites:

- Managed Package: Verify that the latest Agentforce Mobile Apps managed package is installed and configured in your target Salesforce org.
- TestFlight (iOS): If testing on an iOS device, install Apple TestFlight from the App Store. (Skip this step if already installed).
- Preview App: Download the AMA Preview App on the device that you're using for testing. Install by using TestFlight on iOS or direct distribution on Android.

1. Save all unsaved work in the mobile app designer before opening the preview.
2. Select your preferred previewing experience, in the designer, or on a device.
3. Open the Preview App (via TestFlight on iOS or directly on Android).
4. In the designer, select the **Preview** tab, and scan the QR code with the device camera. Log in to the app with your org credentials.
5. When making subsequent edits in the designer, save your changes. Sync the app to get the latest changes without rescanning.