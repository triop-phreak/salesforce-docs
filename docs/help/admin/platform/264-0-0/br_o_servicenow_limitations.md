---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80c3fa841a7bbee8e47b2e80919a5133f928b3eedbcc5129557aa0266663a28f
title: Backup & Recover for ServiceNow Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_servicenow_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_servicenow_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ec83b1121f17074f1d700c3d29fb868f17f9dd295eeb2c530e86a3808ea5d6c
description: When working with Backup & Recover for ServiceNow, take note of these points.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Backup & Recover for ServiceNow Limitations

When working with Backup & Recover for ServiceNow, take note of these points.

- Restoring is only supported to the same instance and not to a different instance.
- Restoring metadata to a ServiceNow environment is not supported.
- Specific tables sometimes fail to backup with Own Recover Connect due to the String Object Exceeded Max Size error: An internal server error (500) occurred for sys\_email on ServiceNow's side with text:{"error":{"message":"Script Evaluation Exception","detail":"String object would exceed maximum permitted size of 33554432"}
    
    The String Object Exceeded Max Size error occurs when the total record size for a row is more than 32 MB. This is related to a known ServiceNow platform limitation and the current workaround is to decrease the record size below 32MB. When encountered, Own falls back from Own Recover Connect to the Table API v2, and users may see records changed or removed within Smart Alerts or the Backup History. This is due to ACL checks between Own’s API and the Table API.