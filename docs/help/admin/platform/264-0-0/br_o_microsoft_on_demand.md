---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3749c9dc9a5af69c3910ac2d167add15c0215ad58938a2e65aed49185e7ac066
title: Run Backups On Demand in Backup & Recover for Dynamics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_microsoft_on_demand.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_microsoft_on_demand.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6fdbaca3ce4fbb2ea8dbe22b2c98fd73357d90822f8c0ece0590ab574d63708
description: If an automatic backup fails or you don't want to wait for the next scheduled backup, you can start backups whenever you want in Backup & Recover for Dynamics.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Run Backups On Demand in Backup & Recover for Dynamics

If an automatic backup fails or you don't want to wait for the next scheduled backup, you can start backups whenever you want in Backup & Recover for Dynamics.

## Run a Backup Manually

1. Go to the Backup tab.
2. Select the backup service for the org in which the data loss occurred. The Dashboard screen for the selected service appears.
3. Click Back Up Now, if you want to back up the entire service. Optionally, you can open the drop down list to:
    1. Back Up Now with Label - Manually back up the entire service, and add a specific label to this specific on demand backup (for example "Test", and so on)
    2. Back Up Now Specific Tables - Manually back up only specific tables.
4. Wait for the backup to complete.

## Backup Specific Tables Manually

You can run an on demand backup of specific tables within a service, if you don't want to wait until the next automatic backup time, and you don't want to back up the entire org/instance at this time.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Backup Specific Objects/Tables doesn't use Bulk API.

1. Navigate to the Backup tab.
2. Select the backup service in which the data loss or corruption occurred.
3. Select any tab from the left navigation and select Backup now specific tables.
4. The Backup Specific Tables dialog window appears. Select the objects that you want to back up, and click Back Up Now.
    
    The backup of selected objects begins, and a message bar appears at the top of the screen, notifying that the on demand backup request has been submitted for execution.