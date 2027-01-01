---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d273b1c9d3223951820b267fb76225282de5ae636087a907a12aca13451bd5c
title: Execute a Seeding Job for Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/seeding_o_execute_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.seeding_o_execute_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 615808f7a0b97fffcb862de489082da37d00b00ed2e017079d4ac4ae11265565
description: After your seeding template is built, you can use it in a seeding job to copy (seed) data into a Salesforce sandbox or into a Salesforce production org. You can do this directly from the Template Builder tab. If the Seed... button isn't available in the Template Builder tab, contact your administrator to grant you the required permission.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Execute a Seeding Job for Salesforce

After your seeding template is built, you can use it in a seeding job to copy (seed) data into a Salesforce sandbox or into a Salesforce production org. You can do this directly from the Template Builder tab. If the Seed... button isn't available in the Template Builder tab, contact your administrator to grant you the required permission.

To execute seeding jobs, the Seeding application requires that the authenticated user, which the application uses to perform its tasks in Salesforce, is granted certain Salesforce permissions. For the list of these required permissions, see [Salesforce Authenticated User Permission Requirements for Seeding](https://help.salesforce.com/s/articleView?id=platform.seeding_o_auth_user_perms.htm&release=264.0.0&type=5 "In a Salesforce data environment, the Seeding application uses an authenticated user to access production and sandbox orgs. Authenticated users require specific permissions to perform tasks such as building templates that define subsets of related data to extract from a source org. And then using those templates to seed sandboxes with identical data structures.").

Before executing a seeding job:

- Publish the seeding template that you're planning to use for the seeding job, in case that seeding template includes any recently added updates.
- Create a Salesforce sandbox.

The application imposes limits on the number of object records that can be seeded. When a record limit is exceeded during data retrieval from the seeding source, the seeding job is canceled. The limits imposed per seeding job, are:

- For seeding into a sandbox:
    - Maximum number of records can't exceed 20M
    - Maximum number of ContentVersion records cannot exceed 50K
    - Exceeding either one of these two limits results in seeding job cancellation.
- For seeding into a Production org:
    - Maximum number of records can't exceed 10K

When seeding from a backup, the maximum supported size of each backed-up object is 250GB.

At the beginning of each seeding job, the Seeding application verifies the backup size of each object included in the seeding template. If there are object backups that exceed 250GB in size, the seeding job fails. The Seeding application reports these objects and their backup size in the seeding job’s Seeding Report, which is found in the Recent Seeds tab.

1. In the Template Builder tab, click **Seed**. The <template name> window opens and displays the General tab. By default:
    
    The Template Source, as defined in the seeding template being used for this seeding job, is the assigned Seeding Source.
    
    The Seeding application retrieves real-time (Live) data from the seeding source.
2. In the Advanced tab, you can modify the assigned Seeding Source. In the Seeding Source section of the General tab, click **Edit** to open the Advanced tab. In the Advanced tab, the Seeding Source section's drop-down menu provides the following options:
    - Live (default data source selection. Retrieve real-time data that exists in the live source of the service that is assigned as the seeding source.)
    - Latest Backup. Retrieve the most recent (error-free) data backup of the service that is assigned as the seeding source. This option is particularly useful for scheduled seeding jobs having an ongoing frequency, as it eliminates the need of constantly having to update the scheduled job in order to select the most recent backup for the seeding source.
    - The Recent Backups section lists all (error-free) data backups from the past 6 months that exist for the service that is assigned as the seeding source. You can select any one of these backups from which to retrieve the service data. Backups are listed in descending chronological order (newest to oldest) by their processing start <date><time>. If a <label> is defined for a backup (a best practice), it displays to the right of the backup's start <date> <time>. For very large sandboxes, to reduce API calls, and/or to reduce data retrieval time, select a recent backup from which to retrieve the service data to be seeded, rather than retrieving real-time data from the live source. The Recent Backups option isn't available for block storage, meaning customer backups that are stored on hard drives.
    - Any backup of any service: Select this option if you want the Seeding application to retrieve the data to seed from a backup of a service in any status, regardless of the service's status and/or the Salesforce org's status. To get the desired service ID-backup ID pair to enter into each of their respective fields, see [Get Service and Backup IDs for Salesforce Seeding Jobs](https://help.salesforce.com/s/articleView?id=platform.seeding_o_get_backup_and_service_id.htm&release=264.0.0&type=5 "Retrieve data from any service backup, regardless of service or Salesforce org status, by obtaining the Service ID and Backup ID. Seed data from a specific point in time, using any backup, which is useful when the live service is unavailable or unsuitable for seeding.").
3. When executing a seeding job using a Levels template and a backup of a service, the possibility exists that the backup being used may be missing some of the objects, whether root or child objects, that the Levels template includes. You need to define what Seeding processing must do, if it identifies the described situation. Select one of the following options:
    
    - Proceed with the Seeding Job (selected by default) - execute the seeding job, despite there being missing objects in the backup being used (go ahead and seed data into the selected Destination)
    - Cancel the Seeding Job - don't execute the seeding job, due to there being missing objects in the backup being used
    
    If Seeding processing identifies missing objects in a seeding job, then the job's generated Seeding Report includes a Skipped Objects tab. The Skipped Objects tab lists every object missing from the job’s Seeding Source backup, both root and child objects, that was included by the Levels template.
4. In the General tab, select a destination service from the Destination field's drop-down list.
    
    You can select a listed Salesforce production org to be the seeding job’s Destination (seeding into a Salesforce production org). For the requirements and limitations associated with using a production org as the seeding destination see: [Seeding into a Salesforce Production Org: Requirements, Limitations and User Interface Details](https://help.salesforce.com/s/articleView?id=platform.seeding_o_salesforce_org.htm&release=264.0.0&type=5 "When you run seeding jobs with a Salesforce production org as the destination, keep these points in mind.").
    
    Upon selection of a destination service, both the Automations and the Update Indexing sections appear in the General tab.
5. In the General tab, select a seeding method from the Seeding Method drop-down list:
    
    - On a template’s first seeding job per destination service, the Seeding application inserts all the data set records to the destination, without running destination content checks or filtering duplicated data.
    - Incremental: Only nonexistent records are seeded; previously seeded records are not updated. duplicates are not created; The Seeding application ignores any existing records in the destination service that it did not insert. For example, records previously inserted via an external/third-party system.
    - Upsert: Nonexisting records are seeded; previously seeded records are updated; duplicates aren't created, and the Seeding application ignores any existing records in the destination service that it didn't insert. For example, records previously inserted via an external/third-party system.
    - Clean and insert: With this method, the Seeding application first deletes from the destination, all existing records of each object that is defined in the seeding template. Next, the application inserts into the destination all the records, taken from the seeding source, for each of those objects. Objects in the destination that aren't defined in the seeding template remain unaffected by this process. The Seeding application never deletes from the destination the records of auto-cloned objects, for example, the objects Users, Product2, PriceBook, and PricebookEntry. Seeding applies this approach even to any auto-cloned objects that were explicitly added to a seeding template. Seeding handles auto-cloned objects in this manner, because it's Salesforce that initially clones these objects into the sandbox when Salesforce created that sandbox. (In Salesforce, you can always manually delete auto-cloned objects from a destination. If you do so, then the next time you execute a seeding job using that destination, you must select the Advanced tab option Update destination index for template objects.)
    
    On a template’s first seeding job per destination service, the Seeding application inserts all the data set records to the destination, without running destination content checks or filtering duplicated data.
    
    The Upsert method involves a longer seeding processing time and may require additional API calls. This method isn't available for seeding a full sandbox.
    
    The Clean and insert method resets the incremental history tracking data of the destination service.
6. In the Automations section of the General tab, click **Edit** to open the Automations tab. In the Automations tab, select the automations you want to disable. Use the Search for field or the Show drop-down to filter and find the automations you want to disable. The number of automations selected is displayed. The number of unavailable automations is displayed. You can't select the automations that can't be disabled externally, and can only be disabled manually in the Sandbox.
    
    Click the arrow next to an automations group to display that group's list of automations.
7. In the Update Indexing section of the General tab, click **Edit** to open the Advanced tab. If you manually changed, deleted, or added data to the selected destination service, since the last executed seeding job using that destination service, then the destination index must be updated.
    - Do not update destination index (default)
    - Update destination index - this option significantly increases the duration of seeding job processing
8. When a Handling of Missing Objects option is selected in the Advanced tab, the General tab presents it's own Handling of Missing Objects section, which displays the currently selected option and provides the **Edit** link. Click **Edit** to open the Automations tab, where you can modify your option selection.
9. Click **Seed**.
    
    The button is disabled if there's a seed job running that is using the selected destination. The seeding process begins, and you are transferred to the Recent Seeds tab. During the seeding job, the current object and the number of records for that object are displayed. You can view the total number of retrieved records that'll be seeded. When the seeding job is completed, the Seeding application automatically sends an email notification that informs about the seeding job's status. You can elect not to receive these emails through your account settings.

## Abort a Seeding Job that’s Being Processed

You can abort a Salesforce seeding job that is being processed.

You can also abort a seeding job during the update of the destination service \[the synchronizing processing step\], however, doing so is not recommended because the Seeding application won't know what data, if any, was successfully updated before aborting the seeding job.

1. To abort a seeding job, in the Recent Seeds tab, on the right side of the progress bar of a seeding job entry, click the (enabled) X to abort that seeding job being processed.
2. To abort a seeding job during the update of the destination service \[the synchronizing processing step\]:
    1. Access the Salesforce Setup interface of the destination <service>.
    2. Open the Setup Home tab.
    3. In the Quick Find field, search for the term Bulk Data Load Jobs.
    4. In the In Progress table, look for Bulk Data Load jobs that meet the criteria:
        
        The job was submitted by the authenticated user.
        
        The job's operation (insert/update/delete) matches with the object mentioned beneath the progress bar of the seeding job entry in the Recent Seeds tab.
    5. In the Action column, click **Abort** for any Bulk Data Load jobs meeting the criteria.