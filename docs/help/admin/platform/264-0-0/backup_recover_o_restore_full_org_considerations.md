---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb10ea5095e1231055f85ad721265781b98e7f54212260e22a84acff62fb9635
title: Considerations for Restoring a Full Organization to Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_restore_full_org_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_restore_full_org_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a27f475bc6ca46a055599c466dc5c3591be891576c74a6ea9769e351dccf7737
description: When you restore a full org to a previous state, keep these points in mind.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Considerations for Restoring a Full Organization to Salesforce

When you restore a full org to a previous state, keep these points in mind.

## About Restore Full Organization

The Restore full organization provides a means to bring back something that was lost from an Org. Restore full organization can restore to a certain snapshot.

This function is designed for restoring data in an entire Org to its prior state, or to revert changes that were made in a given time frame. For example, it can be used in a scenario where a third-party integration corrupts or causes data loss across the entire Org.

A Restore full organization restores all deletions and changes between two selected snapshots. It includes deleted and changed records that occurred between the two backup snapshots.

## When Should Restore Full Organization Be Used

To restore data in an entire Org to a specific prior state, or to revert changes made in a given time frame. For example, when a third-party integration corrupts or causes data loss across the entire Org.

In most scenarios, Restore full organization is not an ideal approach for disaster recovery planning. Generally, only a subset of objects (within the Org) need to be restored. Since a Restore full organization may take a long time (in the case of a large Org), it should be used only when the corruption has occurred broadly across the Org.

As a general rule, Own does not recommend using the Restore full organization restore task, unless it’s required, since any intentional changes are lost, and due to the amount of time required to restore a full Org.

## Restore Full Organization versus Repair Data Loss or Repair Data Corruption

Own's Restore application provides three options for restoring data:

- Repair data loss - Use this option if an accidental deletion in your environment caused a cascading deletion of records and all their related records and attachments.
- Repair data corruption - Use this option if only a field-level data corruption has occurred in your Salesforce environment.
- Restore full organization - Use this option only if a broad-scale corruption or loss occurred in your Org, or if you are not certain as to the scope of the corruption or loss that occurred in your environment.

## Full Organization Restore versus Multiple Objects Restore

Multiple Objects Restore is a precision restore method for restoring multiple objects that were corrupted or lost in an org. This is the recommended method for restoring multiple objects, for the majority of data loss or corruption instances.

Full Organization Restore is preferable only when all data in an org has been corrupted or lost (or a large part of the org, with many objects/tables).

## Best Practices

Every business should have a verified disaster recovery plan to address data loss.

Own recommends identifying critical objects for business operations and testing data loss scenarios in disaster recovery scenarios or drills. The data loss scenarios should be realistic and planned out ahead of time.

As a best practice, Own recommends leveraging Repair data loss and Repair data corruption instead of Restore full organization, whenever the scope of record restore can be reduced to less than all data in the org.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_warning.png)

Warning

Using Data Restore may revert any intended changes or 'good data' on records that exist in the destination org since no filtering options are available. Therefore, it should be appropriate for Org-wide disasters where ALL data is deemed lost or corrupted.

Consider handling all schema changes (metadata) as well as automations, triggers, and validation rules that may prevent the insertion/update of records in the destination environment. Metadata Compare may be leveraged prior to running the job and the results can then be handled via an ETL tool to ensure a smoother data insertion.

## Required Conditions for Restore Full Organization

When running a Restore full organization restore job, only two points in time (backups) are compared (to determine which data had been deleted or changed).

Make sure that the Org being restored is still in the same environment.

Make sure that the sandbox has not been refreshed.

## Restore Full Organization Limitations

The Restore full organization restore task has the following limitations:

- Does not update or insert records that are not within the two backup snapshots
- Cannot exclude specific objects from the restore
- All changes or record deletions are restored, regardless of whether they were done intentionally or unintentionally. Therefore, any intentional changes are lost.

## Full Organization Metadata Restore

Full Org metadata restore is not currently supported. Should the need arise to restore full org metadata, it can be accomplished by using the 'deploy via Workbench' method, which is easier than the manual process required to restore the full org in the correct order.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Workbench is free to use, but is not an official Salesforce product.

Our platform supports restoring the most common metadata objects: reports, dashboards, permission sets, etc. Any other issues related to restoring metadata objects can be solved with the help of Own technical support.

## Run Time Estimate for Restore Full Organization

Estimating the total run time of a Restore full organization restore job is difficult, since this time can significantly vary from one Org to another, due to the size and complexity of an org's schema.

- **[Restore a Salesforce Organization to Recover Lost Data](https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_repair_full_org.htm&release=264.0.0&type=5)**  
    Revert your entire Salesforce organization to a previous state to recover from widespread data corruption or loss. Restore all deletions and changes between snapshots, including records deleted or changed.