---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 113b996bc150a13aaa60a81c3cd9ec491537204b11d095a824d369271a48d076
title: Limits for Salesforce Spiff Reporting API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/spiff/guides/reporting-api-limits.md
canonical_url: https://developer.salesforce.com/docs/sales/spiff/guide/reporting-api-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16138709e0c3cb4f7b6e6479e13a89d28718bbe6e59ef0abec3b010ffb55b248
products:
  - Salesforce Spiff
---
# Limits for Salesforce Spiff Reporting API

Salesforce Spiff API reports behave differently from other Spiff custom reports, and the Reporting API endpoints have limits on the number of requests you can make and the size of exported files.

## Limitations

- Spiff Reporting API endpoints are compatible with only custom reports that have the API Report type.
- API reports don't support some features of other Spiff custom reports, such as pivoting, grouping, column filtering, and exporting to .xlsx format. You can export API reports to .csv or .csv.gz format only.

## Rate Limits

To help prevent abuse or misuse of the Spiff Reporting API, each endpoint enforces rate limits on the number of requests that you can make. See [Salesforce Spiff Reporting API](https://developer.salesforce.com/docs/sales/spiff/references/spiff-reporting-api-reference?meta=Summary) for specific rate limits for each endpoint.

## File Size

The size of a report and the export format that you specify determine how many files the Reporting API exports.

The [requestExport](https://developer.salesforce.com/docs/sales/spiff/references/spiff-reporting-api-reference?meta=requestExport) endpoint's `compressed` parameter determines the export format.

- When `compressed` is `false` or unspecified, this endpoint exports one or more .csv files.
- When `compressed` is `true`, this endpoint exports one or more .csv.gz files, which are .csv files compressed using gzip.

This API exports files to a cloud storage location, `spiff-attachments-{id}/custom-report-exports/{filename}`.

You can also download an API report directly from the Reporting tab in Spiff. In this case, the API report always downloads as one file.

### .csv Exports

To improve performance, the export process runs in parallel, splitting a single report into multiple files. The number of files generated depends on the report size and cannot be determined beforehand. After the export is complete, you can review the output to see how many files were created.

The way a report is split is system-determined. Even small reports can be divided across multiple files. For example, a small export might generate one file containing only the headers and a second file containing the data rows. This is expected behavior.

### .csv.gz Exports

Compressing the report can reduce the output file size and shorten the time required to create the file.

Because the export process runs in parallel to improve performance, multiple files may be generated. The number of files can vary regardless of the report size.

To learn more about the number of files and their UUIDs (Universally Unique Identifiers), see [getExportStatus](https://developer.salesforce.com/docs/sales/spiff/references/spiff-reporting-api-reference?meta=getExportStatus).

**See Also**

- _Salesforce Help_: [User Roles and Permissions in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm)
- _Salesforce Help_: [Reports and Dashboards in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_report.htm)
- _Trailhead_: [Deliver Smarter Incentives with Salesforce Spiff](https://trailhead.salesforce.com/content/learn/trails/deliver-smarter-incentives-with-salesforce-spiff)
