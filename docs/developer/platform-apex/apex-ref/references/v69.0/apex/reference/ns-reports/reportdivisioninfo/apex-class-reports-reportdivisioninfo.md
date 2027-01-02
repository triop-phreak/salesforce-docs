---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 615e5932842d083f4010a43d7a1c1565c993a53147b34767aadf47dcc2330da0
title: ReportDivisionInfo Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-reports/reportdivisioninfo/apex-class-reports-reportdivisioninfo.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-reports-reportdivisioninfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9cdf686c00f2ad98b41e55608edaa4d81c9cded81c95b5d1bbd31ade7a02b611
products:
  - Salesforce Platform
---

# ReportDivisionInfo Class

Contains information about the divisions that can be used to filter a report.

## Namespace

Available only if your organization uses divisions to segment data and you have the “Affected by Divisions” permission. If you do not have the “Affected by Divisions” permission, your reports include records in all divisions.

[Reports](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-reports.md)

## Usage

Use to filter records in the report based on a division, like West Coast and East Coast.

## ReportDivisionInfo Methods

The following are methods for `ReportDivisionInfo`.

### getDefaultValue()

Returns the default division for the report.

#### Signature

`public String getDefaultValue()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getValues()

Returns a list of all possible divisions for the report.

#### Signature

`public List<Reports.FilterValue> getValues()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[Reports.FilterValue](https://developer.salesforce.com/docs/platform/apex-ref/references/filtervalue/apex-class-reports-filtervalue.md#filtervalue-class)>

