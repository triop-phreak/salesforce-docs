---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e934b5a5e26f8266caa6945fab75c5290e6c1541c2b8839e8b3a548e5d7643e8
title: Post-Upgrade Steps for Digital Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_post_upgrade_steps_for_digital_commerce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_post_upgrade_steps_for_digital_commerce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ec4753b32bdc9e6feed98d6a41ff7d6328f281ae6157451567a923e03699d70
description: To help prevent excess consumption of storage, clear all records from the CachedAPIResponse__c table after every major upgrade.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Post-Upgrade Steps for Digital Commerce

To help prevent excess consumption of storage, clear all records from the CachedAPIResponse\_\_c table after every major upgrade.

1. Click the Setup icon, and from the menu, click Developer Console.
2. In **Debug**, click Open Execute Anonymous Window.
3. Enter the following code:
    
    ```
    delete [select Id from vlocity_cmt__CachedAPIResponse__c];
    delete [select Id from vlocity_cmt__CachedAPIResponseOffers__c];
    delete [select Id from vlocity_cmt__CachedAPIChange__c];
    delete [select Id from vlocity_cmt__CachedAPIChangeEntry__c];
    ```
4. Click Execute.
5. From the App Launcher, click Vlocity CMT Administration.
6. Click Cacheable API Jobs.
7. Beside **Populate API Cache**, click Start.