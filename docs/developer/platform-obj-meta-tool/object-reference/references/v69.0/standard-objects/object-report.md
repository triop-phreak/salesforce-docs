---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 18a38bee9bfcfa5471127d456ba46ea2124befceb68fe88590f6218d7b75b0e6
title: Report
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-report.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-report.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e749d22a96f7f92fe309cb1d3386048534049862206db87622a2e7fc894349bd
products:
  - Salesforce Platform
---
# Report

Represents a report, a set of data that meets certain criteria, displayed in an organized way. Access is read-only.

## Version

Introduced in API version 20.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`, `search()`

## Fields

### Description

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The description of the report. Limit: 255 characters.

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 14.0
- **Description:** Required. The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization. Label is **Report Unique Name**.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

### FolderName

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 35.0
- **Description:** Name of the folder that contains the report.

### Format

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 29.0
- **Description:** Required. Indicates the format of the report. Can have one of these values:

- **Tabular** for reports in that format. In the application, the label is `Tabular`.
- **Summary** for reports in that format. In the application, the label is `Summary`.
- **Matrix** for reports in that format. In the application, the label is `Matrix`.
- **Multiblock** for reports in joined format. In the application, the label is `Joined`.

### LastRunDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Returns the date the report was last run. Label is **Last Run**.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Required. The report label used in the user interface.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 14.0
- **Description:** The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values.

- In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
- In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.

This field can’t be accessed unless the logged-in user has the Customize Application permission.

### ReportTypeApiName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 48.0

## Supported Query Scopes

Use these scopes to help specify the data your SOQL query returns.

- **allPrivate**: Records saved in all users’ private folders.

  Requires the user permission "Manage All Private Reports and Dashboards" and [Enhanced Analytics Folder Sharing](https://help.salesforce.com/HTViewHelpDoc?id=analytics_sharing_enable.htm). If your organization was created after the Summer ’13 release, you already have Enhanced Analytics Folder Sharing. Available in API version 36.0 and later.
- **created**: Records created by the user running the query.
- **everything**: All records except records saved in other users’ private folders.
- **mine**: Records saved in the private folder of the user running the query.
- **organizationOwned**: Records saved in Unfiled Public Reports. In Lightning Experience, the Unfiled Public Reports folder is called Public Reports.

## Usage

Use the report object to get report metadata. Query, search, or retrieve specific metadata on reports. Report object fields are read-only.

## Example: Reports with “Sales” in Their Name

This SOQL query returns reports that contain the name “Sales” and lists their developer names, format, ID, and report name.

```
SELECT DeveloperName,Format,Id,Name FROM Report WHERE Name LIKE '%Sales%'
```

## Example: Reports in an Inactive User’s Private Folder

This SOQL query returns reports saved in a specific user’s private folder.

```
SELECT Id FROM Report USING SCOPE allPrivate WHERE OwnerId = ‘005A0000000Bc2deFG’
```

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ReportFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

