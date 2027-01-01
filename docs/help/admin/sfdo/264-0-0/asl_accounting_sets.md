---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6eda518bd6f0010da38aa05aac2d3f3d00c502cff4fccbf4fa1dd091e94a7cc
title: Accounting Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/asl_accounting_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.asl_accounting_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8478fbda4fc8cdb4b36af1583bfb20db9a3e8eaa04f90ada52d265f8701247b0
description: Map your financial data to the Accounting Subledger data model using accounting sets, and configure settings for each set to generate transaction journal records.
products:
  - Education
  - Cross Cloud
release: "264"
---
# Accounting Sets

Map your financial data to the Accounting Subledger data model using accounting sets, and configure settings for each set to generate transaction journal records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/images/icon_note.png)

Note Starting in March 2023, Salesforce offers Accounting Subledger built on the core Salesforce platform. This article provides information about that product. For information about the managed packaged version of Accounting Subledger, see [Accounting Subledger Legacy Documentation](https://sfdo-docs.s3.us-west-2.amazonaws.com/Accounting_Subledger_Legacy_Documentation.pdf). If you're not sure which version your institution uses, check with your Salesforce administrator.

- **[Object Models for Accounting Sets](https://help.salesforce.com/s/articleView?id=sfdo.asl_object_models.htm&release=264.0.0&type=5)**  
    Accounting sets enable you to specify which objects and fields store your source data and how to generate transaction journal records from it. It's a flexible approach that lets you map your financial data model to a logical data model, supporting from one to four objects, including the Fund Account object. Each accounting set represents a set of financial data, such as revenue from gifts or expenses from fees.
- **[Map Your Source Data to Accounting Sets](https://help.salesforce.com/s/articleView?id=sfdo.asl_map_your_source_data_to_accounting_sets.htm&release=264.0.0&type=5)**  
    Choose which source record fields to use for transaction journal records generation by mapping them to accounting set fields.
- **[Configure Accounting Set Settings](https://help.salesforce.com/s/articleView?id=sfdo.asl_configure_accounting_set_settings.htm&release=264.0.0&type=5)**  
    After you map source fields to accounting set destination fields, configure how Accounting Subledger generates transaction journal records for each accounting set.
- **[Create Accounting Field Mappings](https://help.salesforce.com/s/articleView?id=sfdo.asl_create_accounting_field_mappings.htm&release=264.0.0&type=5)**  
    Generate financial data beyond the default transaction journal record fields with accounting field mappings.
- **[Manage Accounting Sets](https://help.salesforce.com/s/articleView?id=sfdo.asl_manage_accounting_sets.htm&release=264.0.0&type=5)**  
    When you're done configuring accounting sets, activate them. After you do so, you can no longer change the object model but you can deactivate it in order to update its other settings.
- **[Considerations for Deleting or Merging Primary Object Records](https://help.salesforce.com/s/articleView?id=sfdo.asl_delete_merge_primary_records.htm&release=264.0.0&type=5)**  
    Deleting or merging records used as primary objects in accounting sets doesn't trigger reversals.
- **[Accounting Set Example Configurations](https://help.salesforce.com/s/articleView?id=sfdo.asl_acct_set_example_config.htm&release=264.0.0&type=5)**  
    Review recommended accounting set mappings for common use cases.