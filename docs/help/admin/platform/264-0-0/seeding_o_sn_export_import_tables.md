---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd8483f01f20451442c37b3b9ae4760e1950c57c6a7f67f4c924c77b10e16e39
title: Export and Import the Seeding Template Table Hierarchy in ServiceNow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/seeding_o_sn_export_import_tables.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.seeding_o_sn_export_import_tables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b6e59c129e904adf5109eca6a19a8257a01ac98a8fbdcd8c5fa251bdcf9632d
description: Use ServiceNow Seeding to export and import your table hierarchy and reuse templates across environments. Reusing templates eliminates manual copying, which saves time and minimizes errors.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Export and Import the Seeding Template Table Hierarchy in ServiceNow

Use ServiceNow Seeding to export and import your table hierarchy and reuse templates across environments. Reusing templates eliminates manual copying, which saves time and minimizes errors.

You can export the template tables' hierarchy and import it into a different template.

This is useful for the following use cases:

- Reusing templates between different environments instead of manually copying the hierarchy.
- In ServiceNow Seeding, allowing developers to copy the hierarchy to a new template where they have permission to change the anonymization template and source service.
- Saving the hierarchy at a particular phase for further use.

1. From the Template Builder menu, select Export to download the file to your local drive.
2. In the target template, in edit mode, the Import option is available. Click Import.
    
    The previously downloaded file is uploaded. The system overwrites your current hierarchy and replaces it with the imported tables and their filters.