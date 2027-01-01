---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97eb76240ac433d902c3d254546351ddbfb73e36aec487654a2a37a556f1fc06
title: Delete a Dynamics Sandbox Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_microsoft_services_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_microsoft_services_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32a719186ddb49eed2501060d7963d6b0530277189b4bc6ba25ca465df2cb576
description: Free up resources and storage space after a sandbox service is outdated or refreshed. Deleting a sandbox service permanently removes all data associated with it.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Delete a Dynamics Sandbox Service

Free up resources and storage space after a sandbox service is outdated or refreshed. Deleting a sandbox service permanently removes all data associated with it.

Sandbox Data and Metadata services can both be deleted.

1. Select the sandbox service you want to delete.
2. Select the Options tab and then select the General tab.
3. In the General tab click the three dots and select Pause or Archive Service.
    
    If it isn't enabled (if it’s grayed out), contact your business unit’s Admin or Master Admin (as required) to enable the self-served archiving function.
4. Click Delete This Service and its Backups.
5. A popup confirmation dialog appears, prompting you to confirm that you wish to remove (delete) the sandbox service.
6. Click Remove to delete the sandbox service.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_warning.png)
    
    Warning Once you remove (delete) a sandbox service, all the data for this service will be permanently deleted!
    
    After the service has been deleted, a confirmation message appears at the bottom of the screen.