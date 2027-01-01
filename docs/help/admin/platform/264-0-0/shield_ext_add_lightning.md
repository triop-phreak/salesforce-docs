---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b0a21ec8099952cd7b7c2e2ef5d87375ad67eb54e01b34f7d9d457c5f13cb53
title: Add Lightning Components to Secure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/shield_ext_add_lightning.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.shield_ext_add_lightning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 894ab2f91d3e618a2b967243dbd71876e101e829e697d0cbde08c107ca694ba7
description: Integrate security features and functionalities into Salesforce record pages by adding Lightning components. Improve the security posture of your Salesforce instance by using components that make security-related data easily accessible and manageable right from the record pages.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Add Lightning Components to Secure

Integrate security features and functionalities into Salesforce record pages by adding Lightning components. Improve the security posture of your Salesforce instance by using components that make security-related data easily accessible and manageable right from the record pages.

1. Navigate to the specific record page.
2. Click **Menu**.
3. Select **Edit Page**.
4. In the Custom - Managed section, on the bottom of the left column, drag "FieldHistoryExplorer" and "SecurityAccessExplorer" to the desired location.
5. Be sure to "Save" and "Activate" for all users before exiting the Lightning App Builder.
    
    The Lightning component is now visible on the record pages.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note There is a general session setting that can cause the "Access Management Security Access Explorer" Lightning component to malfunction. If issues are encountered, deselect **Enable clickjack protection for customer Visualforce pages with headers disabled**.