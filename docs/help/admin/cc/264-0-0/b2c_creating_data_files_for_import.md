---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7c6860d58b6990995d9e55830c6f1550e09a40454277a7ea8eb321e89e1ec19
title: Data Import Planning in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_creating_data_files_for_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_creating_data_files_for_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5273fcf191fcce9681f068382536c66f9b42b76cc736be84b8b5a3c509e403ec
description: After you document the data structure and scope, map existing data to the B2C Commerce format and plan exports back to the merchant's systems.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Data Import Planning in B2C Commerce

After you document the data structure and scope, map existing data to the B2C Commerce format and plan exports back to the merchant's systems.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Complete these tasks:

- Set up the B2C Commerce site
- Create an import file specification
- Define a process to create, transfer, and import files

## Import File Specification

- Use the B2C Commerce schema as a starting point for building your file specification.
- Export a sample file from the Reference Application.

## Transfer and Import Process

Identify the number of feeds required. For each data feed, determine:

- How and how often you transfer files from the backend system, and how the frequency affects page caching performance
- Where you import the data. You typically import data into the staging instance. If you import small datasets frequently, you can import them into both the staging and production instances.
- Which import mode works with your backend systems and meets your merchant's requirements, such as MERGE, UPDATE, or REPLACE

Consider how this process affects other processes, such as staging and indexing. Build a repeatable process that transforms merchant data files into B2C Commerce XML files. Run the import on a schedule, or run it manually in Business Manager.

#### See Also

- [Import Modes in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_import_modes.htm&release=264.0.0&type=5 "The import mode defines how B2C Commerce interprets every object in an import feed. Import modes apply to all B2C Commerce schema import files.")
- [File Formats in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_file_formats.htm&release=264.0.0&type=5 "B2C Commerce accepts only XML import files that conform to the B2C Commerce schema files. B2C Commerce no longer supports preprocessing comma-separated value (CSV) files.")
- [Automate Import/Export in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_automating_import_export.htm&release=264.0.0&type=5 "Automate recurring imports and exports in B2C Commerce with jobs that run import and export job steps on a schedule.")