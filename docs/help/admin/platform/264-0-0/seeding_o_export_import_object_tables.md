---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33109c9a681ea39f9b7b2b4178fcc0096c5dca07a6c516e36073a3b2cea2e677
title: Export and Import the Seeding Template Object Hierarchy in Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/seeding_o_export_import_object_tables.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.seeding_o_export_import_object_tables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e83f5aae45ddade986568a8d34900b0d316c70b66ffcbdfba4b7772963313dcb
description: Use Salesforce Seeding to export and import your object hierarchy and reuse templates across environments. Reusing templates eliminates manual copying, which saves time and minimizes errors.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Export and Import the Seeding Template Object Hierarchy in Salesforce

Use Salesforce Seeding to export and import your object hierarchy and reuse templates across environments. Reusing templates eliminates manual copying, which saves time and minimizes errors.

You can export the template objects'/tables' hierarchy and import it into a different template.

This is useful for the following use cases:

- Reusing templates between different environments instead of manually copying the hierarchy.
- In Salesforce Seeding, allowing developers to copy the hierarchy to a new template where they have permission to change the anonymization template and source service.
- Saving the hierarchy at a particular phase for further use.

1. From the Template Builder menu, select Export to download the file to your local drive.
2. In the target template, in edit mode, the Import option is available.
3. Click Import. The previously downloaded file is uploaded.
    
    The system overwrites your current hierarchy and replaces it with the imported objects/tables and their filters.