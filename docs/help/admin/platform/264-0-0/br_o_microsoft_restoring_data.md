---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a0a12af6852d7d2bd4b10cb0702f199fa4040d09580dadbae94d5c1096bd3de
title: Restoring Data to Dynamics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_microsoft_restoring_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_microsoft_restoring_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd0399b85ac111ae25ffaf26184826311ba0dcba099fa952c22984c27e7a1195
description: The Restore application provides a comprehensive solution for restoring data based on backups to your Dynamics environment.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Restoring Data to Dynamics

The Restore application provides a comprehensive solution for restoring data based on backups to your Dynamics environment.

Restore for Dynamics enables you to:

- [Repair Data Loss in Dynamics](https://help.salesforce.com/s/articleView?id=platform.br_o_microsoft_repair_lost_corrupt_data.htm&release=264.0.0&type=5): For a selected service, restore deleted records, any deleted child records, and any deleted attachments.
- [Repair Data Corruption in Dynamics](https://help.salesforce.com/s/articleView?id=platform.br_o_microsoft_repair_lost_corrupt_data.htm&release=264.0.0&type=5): For a selected service, restore corrupted field data or column data.

## Requirements

To work with Restore you need to:

- Purchase Recover
- Create a minimum of one service
- The created service has a minimum of two existing data backups

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note For the user roles and permissions that must be assigned to the authenticated user, including write access, refer to [User Roles](https://help.salesforce.com/s/articleView?id=platform.platform_o_user_roles.htm&release=264.0.0&type=5 "Roles are assigned to users per business unit to provide them permission to perform specific actions. Users can be assigned to one or more specific business units with a different role in each business unit.").

## Support Limitations

- The Own platform limits each account to a maximum of six jobs of the same type performing in parallel, which means a maximum of six Restore jobs can be performing in parallel. However, additional Restore jobs can be submitted to the job queue, while six Restore jobs are currently being processed
- The Restore application does not support:
    - Any object/table excluded from the scope of a backup
    - Dynamics tables:
        - Audits
        - Principalobjectsaccess (Sharing information)
        - ReadOnly tables, for example, externalparty, interactionforemail
        - Solution aware tables, for example, canvasapp, workflow, role, privilege, msdyn\_sequence, fieldpermission, and webresource

## Retry Restore Job

After a Repair data loss or a Repair data corruption, it might complete with resulting errors. For example, record’s owner is no longer active in the environment. Review the Bulk Insert and Update Logs to better understand the cause of these errors.

Once you have reviewed the errors and made the necessary adjustments to your environment to resolve them, you can retry the restore job. Select the restore job and click Retry Job at the bottom right.

When you retry a restore job, only the previously failed records are reprocessed. The system skips records that were successfully inserted during the original restore job. This ensures that only the problematic records are addressed, preventing unnecessary reprocessing and the creation of duplicate records.