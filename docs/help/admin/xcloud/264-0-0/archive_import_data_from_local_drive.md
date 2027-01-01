---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b46145cf4cf31214e7f482c09c69df344868e2dc3287a5b76844e25a50e30cc6
title: Import Data from a Local Drive in the Archive App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/archive_import_data_from_local_drive.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.archive_import_data_from_local_drive.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 799862129186f17414741ccf4b0fed2495a080508da0b7cacc2d7a3a9515ec9a
description: Import offloaded Salesforce data stored in local CSV files to the Archive app staging area. Then manage the final data migration and set specific retention periods for your records by configuring an Archive import policy.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Import Data from a Local Drive in the Archive App

Import offloaded Salesforce data stored in local CSV files to the Archive app staging area. Then manage the final data migration and set specific retention periods for your records by configuring an Archive import policy.

Before importing, make sure that your data files meet these requirements:

- **Data Validation**
    - Each CSV file header includes at least 80% of the fields defined for that object in your current schema.
- **File Format**
    - Make sure that each file is in CSV format.
    - Each file contains records for only one Salesforce object type, such as Case.csv.
    - The file name exactly matches the object's API name.
- **File Headers**
    - The first row is a header row.
    - Headers contain the exact API names of the fields for that object, such as _FirstName_.

When your files are configured, upload your source data to the staging area.

1. From the Archive home page, select the Import icon.
2. Select a CSV file to upload, or drop it directly on the page.
3. Click **Import**.
4. When the process completes, click **Done**.

After importing, you can [view or clear records in the staging area](https://help.salesforce.com/s/articleView?id=xcloud.archive_import_manage_staged_data.htm&release=264.0.0&type=5 "View or clear records in the staging area before archiving them.") before creating your archive policy.

## Create an Import Policy in the Archive App

After your offloaded data has been loaded successfully into the Archive app staging area, create and run a special import policy to move your staged data permanently into your archive.

Import policies are only available after data is loaded successfully into the staging area. Verify that the Import-data-load activity has completed successfully before proceeding with a new one.

1. Go to the Policies tab.
2. Select **New**.
3. Select **Archive from Imported Data**.
4. Configure your import policy settings.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)
    
    Important
    
    To archive 1–2 million records daily, archive the entire object tree as a single process. In your Import Policy, select **Archive All Related Records** as the related object selection method. This option reduces processing overhead and optimizes S3 file creation.

Key Characteristics of an Import Policy

- The scheduler is turned off. Use the Run Now option.
- The policy automatically processes all staged records for the selected root object. Filters aren't available.
- The policy processes data from the staging area, not your live org, so there's no performance impact.
- Only one import policy can run at a time, even for different objects. For example, you can't run an import policy for case records while an import policy for email message records is running. This limit prevents duplicate records in your archive when a record that one policy archives as a related record is also a root record in another policy.

Relationship Archiving Settings

- | Setting | Description |
    | --- | --- |
    | Archive All Related Records | This option automatically archives all child records connected to the root record via a lookup relationship. |
    | Don't Archive Related Records | This option performs a targeted archive. The targeted archive includes only the primary records that match your query and their directly dependent child records in a cascade-delete relationship. All other related records, such as those in standard lookup relationships like Contacts on an Account, are excluded from Archive. |
    | Manually Select Relationships | This option provides control to select exactly which direct child relationships are included during archiving. After selecting this option, a list of available child relationships appears, and you select the specific objects to be archived along with the root object. |

### Run and Monitor the Import Policy

1. To start the final archiving process, click **Run Now** on the import policy.
2. Track the status in the Activities tab.
    
    The process is logged with the action type Import-data-archive.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Each archive process is allotted up to 1 million root records. If you plan to import more than 1 million root records, the archive process splits into as many separate processes, each with their own activity, as required until the import policy is complete.

The system is required to complete the full Import-data-load and Import-data-archive cycle for the current dataset before a new import can begin. When the Import-data-archive activity is complete, your data is stored securely, and you can start a new import cycle.

### Retention Policy

Select the criteria from these sources.

- Archived Date
- Created Date
- Last Modified Date

Select the amount of time that you want to retain the archived data. The minimum retention period is one month, and the maximum is 99 years and 11 months.

Creating a retention period of zero years and zero months means data is purged automatically within 24 hours.