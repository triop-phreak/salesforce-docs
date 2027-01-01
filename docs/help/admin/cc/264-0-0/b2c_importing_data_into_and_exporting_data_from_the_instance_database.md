---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57113684a1ed2679ddb84553099c83e204a286cdb34d59d5551883fa5f12737d
title: Data Import and Export on a B2C Commerce Instance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_importing_data_into_and_exporting_data_from_the_instance_database.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_importing_data_into_and_exporting_data_from_the_instance_database.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c283c5bd5a981974d51cd0643c1e5bf6b46f6d9241ee74938bd75741a57f0f44
description: After you transfer files to your instance, import the data into the B2C Commerce database on that instance. You can also export data from the instance database to files.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Data Import and Export on a B2C Commerce Instance

After you transfer files to your instance, import the data into the B2C Commerce database on that instance. You can also export data from the instance database to files.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Use B2C Commerce import and export for most types of site data. For site settings, use Site Import/Export or data replication. For code deployment, use data replication or upload code directly from your local machine via UX Studio.

- **[Manually Run Import/Export in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_manually_running_import_export.htm&release=264.0.0&type=5)**  
    Import and export individual files in Business Manager without a scheduled job, such as during development or for one-time loads.
- **[Automate Import/Export in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_automating_import_export.htm&release=264.0.0&type=5)**  
    Automate recurring imports and exports in B2C Commerce with jobs that run import and export job steps on a schedule.
- **[Creating Import/Export Pipelines in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_import_export_pipelines.htm&release=264.0.0&type=5)**  
    In addition to importing a file, you can also use your import/export pipeline to update search indexes, archive files, and copy bad import files to a specific directory.
- **[XML File Generation from Within B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_xml_file_generation_from_within_demandware.htm&release=264.0.0&type=5)**  
    Standard exports use the B2C Commerce-defined XML schema files. B2C Commerce provides a set of schema files that can be used to create the most common export files.
- **[Attribute Management from a Backend System in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_managing_attributes_via_a_backend_system.htm&release=264.0.0&type=5)**  
    If a backend catalog management system defines your product attributes, import the attribute definitions into B2C Commerce with catalog import. Then prevent edits to those attributes in Business Manager.