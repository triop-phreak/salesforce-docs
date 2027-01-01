---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39a21a7c81d91e957380076a2c2c512feef793c53d65596f3282a1e9ed3420d2
title: Working with Formula Fields for Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_formula_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_formula_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8dad36c3ce419a34065c8b3efb135d9a58e6a820791567a4104660d006397d0c
description: Formula fields in Salesforce are read-only, so Own Data Platform captures the formula's logic as part of the metadata backup. And then, restoring or replicating records automatically recreates the formula's result upon data insertion.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Working with Formula Fields for Salesforce

Formula fields in Salesforce are read-only, so Own Data Platform captures the formula's logic as part of the metadata backup. And then, restoring or replicating records automatically recreates the formula's result upon data insertion.

The Own Data Platform application excludes the value (the result) of the formula fields in the data backup, and instead captures the "how-to" as a separate item within the Metadata backup.

When restoring or replicating the object’s records which have formula fields, the metadata responsible for the calculation will recreate the result automatically upon insert. You can restore these metadata XMLs with a third party IDE tool (such as [Workbench](http://kb.ownbackup.com/articles/knowledgebase/Metadata-Restore-Identify-Download-7-5-2020)).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Workbench is free to use, but is not an official Salesforce product.

Sometimes you may need to access the actual formula from the metadata backup for various reasons such as comparing an older calculation to a recent change or simply for audit purposes.

To access it, simply navigate to the Metadata backup history, select ‘CustomObject’ , and then download the zip file.

Within each object, you will find the formula field calculation in the XML.

In this example, we show a formula calculated on a field in the Case object to determine Case age.

![A formula on a field to determine Case age](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/own_from_salesforce/images/backup_recover_formula_fields_calculation.png)