---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 30dc09872971fde2b075f97357f325db2e87bb5e0d454da4cb20d20abaf8935c
title: Recommendations for Using Code Sets and Code Set Bundles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_code_set_recommendations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_code_set_recommendations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbe4cd74261075f724ba877410eea504c0e541218f1b47ae282ffc2685afa344
description: The type and range of codes required vary across organizations. The code requirements also depend on the type of care and services organizations provide and on the terminology systems they prefer. As such, Life Sciences Cloud doesn’t pre-populate these objects with any codes from terminology systems.
products:
  - Life Sciences
release: "264"
---
# Recommendations for Using Code Sets and Code Set Bundles

The type and range of codes required vary across organizations. The code requirements also depend on the type of care and services organizations provide and on the terminology systems they prefer. As such, Life Sciences Cloud doesn’t pre-populate these objects with any codes from terminology systems.

As an admin, it’s up to you to populate these objects with the codes your organization needs. As the volume of required codes can be immense, we recommend that you use the Salesforce Data Loader to import code data into your orgs.

Data Loader is a client application for the bulk import or export of data. Use it to insert, update, delete, or export Salesforce records. When importing data, Data Loader reads, extracts, and loads data from comma-separated values (CSV) files or from a database connection. When exporting data, it outputs CSV files.

Check [Considerations for Installing Data Loader](https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/installing_the_data_loader.htm) for system requirements and other prerequisites to using Data Loader.

Data integrity in your code database is vital to the smooth functioning of your organization. It’s likely that you don’t want your users to modify codes or add new ones. Such code changes can interfere with the automated approval processes you’ve set up and result in unintended authorizations. Therefore, we recommend modifying the access permissions on these objects after you populate these objects with the data your organization needs. You can give your users Read-Only access to these objects, or even prevent new record creation in them after your initial data loading.