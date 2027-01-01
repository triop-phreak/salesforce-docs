---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a014743745add100f23ec2f2fe9d5c52ae6301ffc7c1c1299f60db4a5544d5a1
title: Transfer Setup Data Between Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_transfer_setup_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_transfer_setup_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3252c4677a6b6a036182b6177f8d6810af08b3897df9da43cd6891bc8d4c33ed
description: Copy setup data from one org to another with the Transfer Setup Data plug-in for Salesforce CLI. The plug-in preserves record hierarchies and relationships, so you can promote configurations from sandbox to production without manually recreating and relinking records.
products:
  - Insurance
release: "264"
---
# Transfer Setup Data Between Orgs

Copy setup data from one org to another with the Transfer Setup Data plug-in for Salesforce CLI. The plug-in preserves record hierarchies and relationships, so you can promote configurations from sandbox to production without manually recreating and relinking records.

Moving setup data between orgs typically means creating records again and restoring relationships between them. With the Transfer Setup Data plug-in, you can finish this migration in a single command. You start with a dataset definition to specify the objects, fields, and relationships to transfer. Then, you run the command with this definition to copy records from your source org to your target org in one operation.

To replicate Digital Insurance product models between orgs, use the built-in standard dataset definition. Create custom dataset definitions to transfer any standard or custom objects that your implementation needs.

For installation steps and the full CLI reference, see [Transfer Setup Data plugin README](https://github.com/salesforcecli/plugin-data-setup-transfer/blob/main/README.md). To learn more about the dataset definitions, see [Data Transfer User Guide](https://github.com/salesforcecli/plugin-data-setup-transfer/blob/main/doc/data-transfer-user-guide.md).