---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 151c7c3c2c70c768f9b006ea2129ac3dcfea5ac5d574998c8d059095600253bd
title: External IDs for Salesforce Connect External Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/forcecom/externaldata/apex-connector-external-id.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connector-external-id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 584ae64e6fa1a4828e57143edd80e016cf485bafcbb048e73099bc04709b9908
products:
  - Salesforce Platform
---

# External IDs for Salesforce Connect External Objects

When you access external data with a custom adapter for Salesforce Connect, the values of the External ID standard field on an external object come from the `DataSource.Column` named `ExternalId`.

Each external object has an `External ID` standard field. Its values uniquely identify each external object record in your org. When the external object is the parent in an external lookup relationship, the External ID standard field is used to identify the child records.

**important:** - The custom adapter’s Apex code must declare the `DataSource.Column` named `ExternalId` and provide its values.
- Don’t use sensitive data as the values of the External ID standard field or fields designated as name fields, because Salesforce sometimes stores those values.

  - External lookup relationship fields on child records store and display the External ID values of the parent records.
  - For internal use only, Salesforce stores the External ID value of each row that’s retrieved from the external system. This behavior doesn’t apply to external objects that are associated with high-data-volume external data sources.

## Example

This excerpt from a sample `DataSource.Connection` class shows the `DataSource.Column` named `ExternalId`.



```apex

    override global List<DataSource.Table> sync() {
        List<DataSource.Table> tables =
        new List<DataSource.Table>();
    List<DataSource.Column> columns;
    columns = new List<DataSource.Column>();
    columns.add(DataSource.Column.text('title', 255));
    columns.add(DataSource.Column.text('description',255));
    columns.add(DataSource.Column.text('createdDate',255));
    columns.add(DataSource.Column.text('modifiedDate',255));
    columns.add(DataSource.Column.url('selfLink'));
    columns.add(DataSource.Column.url('DisplayUrl'));
    columns.add(DataSource.Column.text('ExternalId',255));
    tables.add(DataSource.Table.get('googleDrive','title',
        columns));
    return tables;
    }
```

**See Also**

- [_Apex Reference Guide_: Column Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_DataSource_Column.htm)
