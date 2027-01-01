---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5636322107535f73ff57841734420f1c801f416055da9bd631771df7a3cb8d40
title: Creating Import/Export Pipelines in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_creating_import_export_pipelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_creating_import_export_pipelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92c004256faccc6b8dedbf2cc556686a06ab4d84de54cc8fe5883a66d77db552
description: In addition to importing a file, you can also use your import/export pipeline to update search indexes, archive files, and copy bad import files to a specific directory.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Creating Import/Export Pipelines in B2C Commerce

In addition to importing a file, you can also use your import/export pipeline to update search indexes, archive files, and copy bad import files to a specific directory.

Because jobs can't pass parameters to a pipeline, specify the names of files to import in the pipeline itself.