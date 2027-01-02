---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ec88cf177ac92282b3ee38ad32148115d38841b578bc552f0e586b23c4d12b8
title: DashboardComponent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-dashboardcomponent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dashboardcomponent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a626c35eaf7b2eb6e502309c0185c786a63bf066b08f94cbb0e9b24e4b05246f
products:
  - Salesforce Platform
---
# DashboardComponent

Represents a dashboard component, which can be a chart, metric, table, or gauge on a dashboard. Access is read-only.

## Version

Introduced in API version 21.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### ChartTheme

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 42.0

### ChartUrl

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 22.0

### ComponentType

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 22.0

### ConfigError

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 22.0

### CustomReportId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 23.0
- **Description:** Requires the user permission "Manage All Private Reports and Dashboards." The ID of the report that provides data for the dashboard component. See [Report](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-report.md).
- **Relationship name:** CustomReport
- **Relationship type:** relationship
- **Refers to:** [Report](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-report.html)

### DashboardColumn

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 22.0

### DashboardId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the dashboard that contains the dashboard component. See [Dashboard](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dashboard.md).

This is a relationship field.
- **Relationship name:** Dashboard
- **Relationship type:** relationship
- **Refers to:** [Dashboard](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-dashboard.html)

### Footer

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 22.0

### Header

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 22.0

### Height

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 22.0

### HtmlUrl

- **Type:** url
- **Properties:** Group, Nillable
- **Introduced:** API version 22.0

### LastRefreshDate

- **Type:** datetime
- **Properties:** Nillable
- **Introduced:** API version 22.0

### Metric

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 22.0

### MetricBreakpointColor

- **Type:** string
- **Properties:** Group, Nillable
- **Introduced:** API version 22.0

### MetricValue

- **Type:** string
- **Properties:** Group, Nillable
- **Introduced:** API version 22.0

### Name

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the dashboard component.

### RunningUserError

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 22.0

### RuntimeError

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 22.0

### RuntimeWarning

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 22.0

### SortOrder

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Introduced:** API version 22.0

### TableContent

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 22.0

## Usage

Provides read only access to the current values in dashboard component fields.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DashboardComponentFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

