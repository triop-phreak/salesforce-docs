---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb6f9db07d157955d1d9515a73b9dfc904b69686695af7141daff6b962da4672
title: Storing CRM Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_stream_types_crm_storing.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_stream_types_crm_storing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bc3644277d4212f3d3a2f7138c5777f378bec958156aaf96976be289af67f4f
description: The CRM data is stored in the database in two separate tables.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Storing CRM Data

The CRM data is stored in the database in two separate tables.

One table has the Lead Key, Lead Detail IDs, and Type 2 Dimensions.

![table\_1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_crm_table1.png)

And the other table has Lead Key with the Type 1 Dimensions:

![dimensions\_table](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_crm_table2.png)

You can examine the way in which your CRM data is stored in the database using the Dimension Explorer. Here you can see that the CRM entities have two identical fields accessible from the Dimension Explorer’s dropdown. Each entity is sourced from a different table.

![dimension\_explorer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_crm_dimension_explore.png)

By viewing the dimensions available in each table allows you to recognize which table they belong to.

![dimensions\_list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_crm_dimension_explore_table1.png)

![dimensions\_list\_2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_crm_dimension_explore_table2.png)

Having access to the CRM data from the Dimension Explorer and understanding its allocation into the separate tables allows you to examine and manage your CRM data better. For example, the Dimension Explorer is the only place from which you can see the data at Lead Detail ID level. It’s where you can validate the different Stage values and Modified Dates for a certain Lead, as it appears in the database. Since the data is at the workspace level, if you must delete your data, you have to delete the relevant rows from the Dimension Explorer. Deleting the related data stream doesn’t delete the data.

![delete\_leads](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_crm_dimension_explore_delete.png)

When deleting CRM data, it must be deleted from both tables. If you delete the data from the table that contains the Key and Type 1 Dimensions, then the data from the table with the Detail ID breakdown is automatically deleted .