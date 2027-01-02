---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 676f37ddfda10d8bd203a6021e015955b8485797b07b5d0d3ddf878f4c9287b4
title: Using SmartStore to Securely Store Offline Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/offline-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d52c49fabcec365cbfc093730936c644ac4baefde112b2367c2dba81477151f
products:
  - Mobile App
---
# Using SmartStore to Securely Store Offline Data

Mobile devices can lose connection at any time, and environments such as hospitals and airplanes often prohibit connectivity. To handle these situations, it’s important that your mobile apps continue to function when they go offline.

Mobile SDK provides SmartStore, a multithreaded, secure solution for offline storage on mobile devices. With SmartStore, your customers can continue working with data in a secure environment even when the device loses connectivity. When you couple SmartStore with Mobile Sync, you can easily keep local SmartStore data in sync with the Salesforce server when connectivity resumes.
