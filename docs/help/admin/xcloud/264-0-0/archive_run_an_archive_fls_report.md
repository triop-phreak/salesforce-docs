---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be2e66a8b735a3129caebe2e892afdb66f336b683b3fd02a454a52fe8ddc93de
title: Run an Archive Field-Level Security (FLS) Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/archive_run_an_archive_fls_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.archive_run_an_archive_fls_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 678fc4261a118571d79e191da6170752e4fb987859b5d67afd3801a03b5fc426
description: To identify which fields to include or exclude during the archive process, run a Field-Level Security (FLS) Report in the Archive app.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Run an Archive Field-Level Security (FLS) Report

To identify which fields to include or exclude during the archive process, run a Field-Level Security (FLS) Report in the Archive app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note The FLS report isn't available for orgs on Hyperforce. On Hyperforce, security protocols handle field permissions differently. For more information, see [Hyperforce Infrastructure in the Archive App](https://help.salesforce.com/s/articleView?id=xcloud.archive_hyperforce_infrastructure.htm&release=264.0.0&type=5 "Your Archive region—not your Salesforce org's Hyperforce status—determines whether Archive uses an authenticated user or the Platform Integration User (PIU), and which setup, security, and import and export options you see.").

To archive a specific field's data, the Authenticated User profile needs read permission for that field. Otherwise, the data doesn't appear in your archived records. The FLS report shows which fields have this permission gap.

## Run an FLS Report

1. Go to the Archive home page.
2. Click **FLS Report**.
3. Click **Run Now**.

The system generates a list of all fields that the Authenticated User can't read. A summary at the top shows the total number of fields found and the time and date that the report was last run.

The report provides these details.

 
| Field | Description |
| --- | --- |
| Acknowledged By | Admin who acknowledged the field's exclusion. |
| Acknowledge Date | Time and date an admin formally acknowledged the field's exclusion from archives. |
| Field Name | API name of the field. |
| Identified On | Time and date the report discovered the permission issue for the field. |
| Object Name | Name of the object associated with the field. |

## Resolve FLS Discrepancies

After reviewing the FLS report, you have the option to include or exclude each field.

### Include Fields in the Archive

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note If the data in a field is essential for preservation, grant read access.

To include fields in the Archive:

1. Under the Setup tab, click **Profiles**.
2. Update the Archive Authenticated User profile directly.
    
    Alternatively, create and assign a permission set that grants read access to the required fields.

We recommend granting the Authenticated User read permission to all fields on the objects that you plan to archive. Granting this permission ensures the most complete record retention.

### Exclude Fields in the Archive

If a field's data isn't required for your archives, you can formally acknowledge its exclusion.

To exclude fields in the Archive:

1. From the FLS report, locate the field that you want to exclude.
2. Click the dropdown arrow on the right side of the field's row and select **Acknowledge**.
    
    This action creates a clear audit trail by automatically populating the Acknowledge Date and Acknowledged By fields.

After making changes, run the report to verify that the issues have been resolved.

## Example Scenario

An admin wants to archive old Case records. Their Case object has a custom field named `$Internal_Notes__c$`, but the Archive Authenticated User profile doesn't have read access to the `$Internal_Notes__c$ field`.

To pinpoint the problem, the admin runs the Archive FLS report, which lists `$Internal_Notes__c$` as a field that can't be read.

To solve the problem, the admin grants permission for the Archive Authenticated User to read the `$Internal_Notes__c$` field. If this permission isn't granted, the archived Case records are incomplete, as all data from the `$Internal_Notes__c$` field is missing.