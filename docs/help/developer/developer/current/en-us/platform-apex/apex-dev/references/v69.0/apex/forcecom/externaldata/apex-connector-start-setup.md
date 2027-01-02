---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9606f825b6aa0ccc65d1d2acb4dde4e5293f4646049181c3358826982ea279e5
title: Set Up Salesforce Connect to Use Your Custom Adapter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/externaldata/apex-connector-start-setup.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connector-start-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57624e30203c9a45d0e12367e690a4f47df19f9907e511a4c59f9dd4917ed01f
products:
  - Salesforce Platform
---

# Set Up Salesforce Connect to Use Your Custom Adapter

After you create your `DataSource.Connection` and `DataSource.Provider` classes, the Salesforce Connect custom adapter becomes available in Setup.

Complete the tasks that are described in “[Set Up Salesforce Connect to Access External Data with a Custom Adapter](https://help.salesforce.com/apex/HTViewHelpDoc?id=apex_adapter_setup.htm)” in the Salesforce Help.

To add write capability for external objects to your adapter:

1.  Make the external data source for this adapter writable. See “[Define an External Data Source for Salesforce Connect—Custom Adapter](https://help.salesforce.com/articleView?id=apex_add_external_data_source.htm)” in the Salesforce Help.
2.  Implement the `DataSource.Connection.upsertRows()` and `DataSource.Connection.deleteRows()` methods for the adapter. For details, see [Connection Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_DataSource_Connection.htm).
