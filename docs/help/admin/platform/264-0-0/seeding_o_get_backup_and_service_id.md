---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5324666fe63a8a01284b306ee8633e602783792f76776363cb101bc7f2b7572c
title: Get Service and Backup IDs for Salesforce Seeding Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/seeding_o_get_backup_and_service_id.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.seeding_o_get_backup_and_service_id.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 618ed7bc3b0ad76ff75c117ff45dedc5b045ab2234d07a9e67cf8c25f8c0ba19
description: Retrieve data from any service backup, regardless of service or Salesforce org status, by obtaining the Service ID and Backup ID. Seed data from a specific point in time, using any backup, which is useful when the live service is unavailable or unsuitable for seeding.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Get Service and Backup IDs for Salesforce Seeding Jobs

Retrieve data from any service backup, regardless of service or Salesforce org status, by obtaining the Service ID and Backup ID. Seed data from a specific point in time, using any backup, which is useful when the live service is unavailable or unsuitable for seeding.

For purposes of executing a seeding job, whether by manual execution or by scheduled execution, the Seeding application offers you the following options from which to retrieve the data to seed into a template’s Destination:

- The Live service of the template’s source - a production org or a sandbox in Salesforce. This is the default choice.
- A recent backup of the template’s source.
- Any backup of any service - a backup of a service in any status, regardless of the service's status and/or the Salesforce org's status.

If you want the application to retrieve the data to seed from any backup of any service, you need to obtain both the ID of the specific service and the ID of the specific backup of that service, which you want for the seeding job.

To get the desired backup (backup ID) of a selected service (service ID):

1. At the top of the Own UI, click on the Backup tab.
    
    The page that opens displays (in either cards view or list view) an information overview about each of your organization’s services.
2. In the page, click on a service whose backups you want to consider using as the seeding source. You can choose a service of any status, regardless of the service's status and/or the Salesforce org's status.
    
    The service’s Latest Backup dashboard page opens.
3. In the navigation panel (left side of page), click on Backup History.
    
    The Backups page opens listing all backups.
4. Scroll/page through the provided list and find the specific backup that you want to consider using as the seeding source. Backups are listed according to their Started At <date><time>.
5. Click on the backup that you are considering.
    
    The page that opens provides detailed information about this backup. By default, the page’s heading is Backup from <date><time>.
6. In the page, do the following:
    1. Review the sObject column entries to verify that the backup contains all the objects that you want included in the seeding job.
    2. Click on the heading to edit it. Enter a meaningful description/label for easy identification of the backup (a best practice).
7. From the page’s URL field, copy and save the following number sequences:
    
    - The number sequence that immediately follows the word services in the URL path (the service ID).
    - The number sequence that immediately follows the word backups in the URL path (the backup ID).
    
    For example, from this URL, https://app1.owndata.com/services/26290/backups/23776757, copy the number sequence 26290 to use as the service ID and copy the number sequence 23776757 to use as the backup ID.
8. When you are in the process of either manually executing a seeding job or scheduling a seeding job, do the following in the Advanced tab:
    1. Select Any backup of any service as the Seeding Source option.
    2. Enter/paste each ID number, which you previously copied and saved in step 7, into its respective field - Service ID, Backup ID.