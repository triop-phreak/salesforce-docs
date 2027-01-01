---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a451db2adcd7b5f7929dc371d106d731d3f4c9e3c007c1af6cd963c605bc468
title: Archive a Dynamics Backup or Sandbox Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_microsoft_services_archive.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_microsoft_services_archive.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2fe30435fa775b0bbd057b6bf0c0d06df4b045251c509a00099a3cfadd650d1
description: Preserve data after a Microsoft Dynamics backup or sandbox service instance is migrated, decommissioned, or duplicated. Archiving backups stops the service from backing up new data. Access archived data for future restoration or data seeding.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Archive a Dynamics Backup or Sandbox Service

Preserve data after a Microsoft Dynamics backup or sandbox service instance is migrated, decommissioned, or duplicated. Archiving backups stops the service from backing up new data. Access archived data for future restoration or data seeding.

Data services and Metadata services can both be archived.

1. Select the backup or sandbox service you want to archive.
2. Select the Options tab and then select the General tab.
3. In the General tab click the three dots and select Pause or Archive Service.
    
    If it isn't enabled (if it’s grayed out), contact your business unit’s Admin or Master Admin (as required) to enable the self-served archiving function.
4. Select the Archive Indefinitely radio button.
5. Click Archive to confirm that you want to archive this production or sandbox service.
    
    After the service has been archived, a confirmation message appears at the bottom of the screen.
    
    Archiving a backup service generates an event (which can be reviewed in the Auditing tab of the Account Settings screen), and sends an email. Unarchiving a backup service generates an event, but does not send an email.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_warning.png)
    
    Warning Once you archive a production or sandbox service, daily auto backups will no longer run for that service!
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_important.png)
    
    Important Although daily auto backups will no longer run for the service that has been archived, the data in the archived service will be retained, and you will be able to restore the data from the archived service.