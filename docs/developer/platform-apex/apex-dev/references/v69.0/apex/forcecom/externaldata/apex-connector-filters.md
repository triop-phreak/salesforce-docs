---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81b2b4d54d2bff0a0c3b360690b748da88460e6790bcde564d93964dcf050530
title: Filters in the Apex Connector Framework
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/externaldata/apex-connector-filters.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-connector-filters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6b112f7e7b49381bb76d385833e049e5f4f829aa6b588a188061cc50ef80e8d
products:
  - Salesforce Platform
---

# Filters in the Apex Connector Framework

The `DataSource.QueryContext` contains one `DataSource.TableSelection`. The `DataSource.SearchContext` can have more than one `TableSelection`. Each `TableSelection` has a `filter` property that represents the `WHERE` clause in a SOQL or SOSL query.

For example, when a user goes to an external object’s record detail page, your `DataSource.Connection` is executed. Behind the scenes, we generate a SOQL query similar to the following. In this query, _columnNames_, _externalObjectApiName_, and _selectedExternalObjectExternalId_ are placeholder values.



```soql
SELECT columnNames
FROM externalObjectApiName
WHERE ExternalId = 'selectedExternalObjectExternalId'
```

This SOQL query causes the `query` method on your `DataSource.Connection` class to be invoked. The following code can detect this condition.



```apex
if (context.tableSelection.filter != null) {
    if (context.tableSelection.filter.type == DataSource.FilterType.EQUALS
        && 'ExternalId' ==  context.tableSelection.filter.columnName
        && context.tableSelection.filter.columnValue instanceOf String) {
        String selection = (String)context.tableSelection.filter.columnValue;
        return DataSource.TableResult.get(true, null,
                tableSelection.tableSelected, findSingleResult(selection));
    }
}
```

This code example assumes that you implemented a `findSingleResult` method that returns a single record, given the selected `ExternalId`. Make sure that your code obtains the record that matches the requested `ExternalId`.

- **[Evaluating Filters in the Apex Connector Framework](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-filters-evaluating.md)**


    A filter evaluates to true for a row if that row matches the conditions that the filter describes.

- **[Compound Filters in the Apex Connector Framework](https://developer.salesforce.com/docs/platform/apex-dev/references/externaldata/apex-connector-filters-compound.md)**


    Filters can have child filters, which are stored in the `subfilters` property.
