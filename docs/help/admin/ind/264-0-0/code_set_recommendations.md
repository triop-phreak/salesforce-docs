---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f8396d4a8d9814f15b1cac5ef47aa4a73010f6a2686d91907d4d065af721be0
title: Recommendations for Using Code Sets and Code Set Bundles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/code_set_recommendations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.code_set_recommendations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34847f80d6b9aeee78899e8c3fe70fc118fc603cd073399cb48da26397d3a6cd
description: The type and range of codes required vary across organizations. The code requirements also depend on the type of care and services organizations provide and on the terminology systems they prefer. As such, Health Cloud doesn’t pre-populate these objects with any codes from terminology systems.
products:
  - Health
release: "264"
---
# Recommendations for Using Code Sets and Code Set Bundles

The type and range of codes required vary across organizations. The code requirements also depend on the type of care and services organizations provide and on the terminology systems they prefer. As such, Health Cloud doesn’t pre-populate these objects with any codes from terminology systems.

As an admin, it’s up to you to populate these objects with the codes your organization needs. As the volume of required codes can be immense, we recommend that you use the Salesforce Data Loader to import code data into your orgs.

Data Loader is a client application for the bulk import or export of data. Use it to insert, update, delete, or export Salesforce records. When importing data, Data Loader reads, extracts, and loads data from comma-separated values (CSV) files or from a database connection. When exporting data, it outputs CSV files.

Data integrity in your code database is vital to the smooth functioning of your organization. Especially if you’re in the payer industry, it’s likely that you don’t want your users to modify codes or add new ones. Such code changes can interfere with the automated approval processes you’ve set up and result in unintended authorizations. Therefore, we recommend modifying the access permissions on these objects after you populate these objects with the data your organization needs. You can give your users Read-Only access to these objects, or even prevent new record creation in them after your initial data loading.

#### See Also

- [Data Loader](https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/data_loader_intro.htm)
- [Install Data Loader](https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/loader_install_general.htm)