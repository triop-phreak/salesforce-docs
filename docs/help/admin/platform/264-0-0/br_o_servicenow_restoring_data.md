---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fda7035133cbf0f11ba593e61bdacdf45ca9e61dca1910d83ca91d869d9d57da
title: Restoring Data to ServiceNow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_servicenow_restoring_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_restoring_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d91ab6c971356a61efa07cbfb322c195ccfffc5f10151292a694259ac505d893
description: The Restore application provides a comprehensive solution for restoring data based on backups to your ServiceNow environment.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Restoring Data to ServiceNow

The Restore application provides a comprehensive solution for restoring data based on backups to your ServiceNow environment.

Restore for ServiceNow enables you to:

- [Repair Data Loss in ServiceNow](https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_repair_lost_corrupt_data.htm&release=264.0.0&type=5): For a selected service, restore deleted records, any deleted child records, and any deleted attachments.
- [Repair Data Corruption in ServiceNow](https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_repair_lost_corrupt_data.htm&release=264.0.0&type=5): For a selected service, restore corrupted field data or column data.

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
    - Any tables excluded from the scope of a backup
    - Salesforce weekly export services
    - Workday services