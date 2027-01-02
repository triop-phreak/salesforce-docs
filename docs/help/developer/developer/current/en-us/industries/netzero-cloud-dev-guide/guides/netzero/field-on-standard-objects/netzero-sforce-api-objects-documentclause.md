---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bce40a559b7bbd648c20d757dc85a53287eee08370c14a6f5b605be0457b65e1
title: DocumentClause
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/field-on-standard-objects/netzero-sforce-api-objects-documentclause.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/netzero-sforce-api-objects-documentclause.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f50348a80bd2afa50048ff04e4c926188ff529c9c93a651a5c9689422f8ddc2
products:
  - Net Zero
---

# DocumentClause

Represents a clause that can be associated with multiple documents.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BusinessUnit

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The business unit relevant to the document clause.

### Country

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The country relevant to the document clause.

### DataSource

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies where the data was sourced from.

### Organization

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The organization relevant to the document clause.

### Region

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The region relevant to the document clause.

### ReportingYear

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reporting year applicable for the document clause.

### ValidEndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date the document clause becomes valid.

### ValidStartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date the document clause becomes invalid.

For more information, see [DocumentClause in Salesforce Contracts](https://developer.salesforce.com/docs/atlas.en-us.clm_developer_guide.meta/clm_developer_guide/sforce_api_objects_documentclause.htm).

