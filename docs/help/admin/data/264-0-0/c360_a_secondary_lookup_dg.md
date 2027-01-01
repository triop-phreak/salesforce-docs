---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab97e54d320c15a658192a27d56995ed602e4dd647109b556b2193b4eed6969a
title: Secondary Lookup for Non-Primary-Key Lookups in Data Graphs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_secondary_lookup_dg.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_secondary_lookup_dg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6fdf102f28f90a83d968ad7d72757b5271a7a7305cd023917d1aab250105645
description: A secondary lookup is a data graph configuration that retrieves a data graph by a non-primary-key text or number field on any participating data model object (DMO), such as an email address or phone number. Use secondary lookup when your application has a customer's email address or phone number but lacks the primary key of the primary DMO or a participating DMO.
products:
  - Data 360
release: "264"
---
# Secondary Lookup for Non-Primary-Key Lookups in Data Graphs

A secondary lookup is a data graph configuration that retrieves a data graph by a non-primary-key text or number field on any participating data model object (DMO), such as an email address or phone number. Use secondary lookup when your application has a customer's email address or phone number but lacks the primary key of the primary DMO or a participating DMO.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

Previously, data graph lookups required the primary key of the primary DMO or the primary key of a participating DMO. Data graph lookups follow one of three query paths. The path determines how much latency a query takes.

After you save a field as a secondary lookup, you can't remove that role from the field.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Lookup Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Description</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Primary key of the primary DMO (root key)</td><td class="slds-cell-wrap" style="vertical-align:top;">Best query latency and lowest query cost.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Primary key of a participating DMO</td><td class="slds-cell-wrap" style="vertical-align:top;">Data 360 automatically creates a lookup when the data graph builds, which keeps query latency low. Query costs are higher than for a root-key lookup.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Secondary-lookup field on a participating DMO</td><td class="slds-cell-wrap" style="vertical-align:top;">Data 360 automatically creates a lookup when the data graph builds, which keeps query latency low. Query costs are higher than for a root-key lookup.</td></tr></tbody></table>

When you query on a secondary-lookup field, Data 360:

- Searches the secondary lookup for the DMO by the supplied value (for example, `dmo.email__c = 'jake@example.com'`).
- Uses the resulting participating DMO ID to look up the data graph's root primary key.
- Uses the root primary key to fetch the data graph's JSON blob.

## Supported Field Types and Query Behavior

- Only text and number fields on participating DMOs can be secondary lookups. Secondary lookup also isn't supported on calculated insight objects (CIOs).
- Secondary lookup isn't supported on fields that have a many-to-one relationship cardinality with the parent object in the data graph.
- Only point queries with a literal equality comparison are supported. Similarity search, semantic search, pagination, and disambiguation aren't supported.
- A secondary lookup returns up to 100 matching data graph records.
- Use secondary lookup for fields that are highly selective (preferably unique per profile), such as email address or mobile phone number. Fields with many duplicates, such as last name, aren't a good fit.
- Secondary lookup is supported only for standard data graphs. Real-time data graphs don't support secondary lookups.

For example, a travel company builds a `Guest Profile` data graph with `Individual` as the primary DMO and `ContactPointEmail` as a participating DMO. The company's website captures a guest's email at sign-in but doesn't have the guest's unified individual ID. While creating or editing the data graph, the data steward marks `ContactPointEmail.email__c` as a secondary-lookup field. The website calls the Data Graph Lookup API with `ContactPointEmail.email__c = 'guest@example.com'` and retrieves the guest's full profile graph in a single call.

- **[Enable Non-Primary-Key Lookups with Secondary lookup](https://help.salesforce.com/s/articleView?id=data.c360_enable_nonpk_sec_lookup_dg.htm&release=264.0.0&type=5)**  
    Select up to three text or number fields on your data graph's participating data model objects (DMOs) to enable non-primary-key lookups. After you save the data graph, Data 360 builds secondary lookup on the selected fields and keeps them refreshed as source data changes.