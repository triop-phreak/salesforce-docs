---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e49e97a971dbfcfbb946e34f112702d046308d0ab38ab3900439d88c469b88b2
title: CRM Analytics REST API Examples
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/crm-analytics/guides/crm-analytics/reference/rest/examples/crm-analytics-examples.md
canonical_url: https://developer.salesforce.com/docs/platform/crm-analytics/guide/crm-analytics-examples.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d39eff0b4ed98bc58c86700a978576f584596d04a1b008c101627b1e3a0618f
products:
  - CRM Analytics
---

# CRM Analytics REST API Examples

Use CRM Analytics REST API examples to perform tasks.

While using the CRM Analytics REST API, keep this in mind:

- Request parameters may be included as part of the CRM Analytics REST API resource URL, for example, `/wave/folders?q=searchtext`. A request body is a rich input which may be included as part of the request. When accessing a resource, you can use either a request body or request parameters. You cannot use both.
- With a request body, use `Content-Type: application/json` or `Content-Type: application/xml`.
- With request parameters, use `Content-Type: application/x-www-form-urlencoded`.
- To test working example of the CRM Analytics API endpoints and view payload information, see the[CRM Analytics Connect API Collection](https://www.postman.com/salesforce-developers/workspace/salesforce-developers/collection/12721794-da62aee9-0da3-4f68-9083-1e10118bc2dd?action=share&source=copy-link&creator=26106753) in Postman. For information about how to authenticate your org with Postman, see the [CRM Analytics Rest API Quick Start](https://developer.salesforce.com/docs/concept/crma-rest-api-quick-start.md)

- **[Query CRM Analytics Data with the Query API](https://developer.salesforce.com/docs/concept/bi-rest-api-query-data.md)**


    Use the CRM Analytics REST API to directly query analytics data using SAQL or SQL queries.

- **[Backup and Restore Previous Versions of CRM Analytics Assets with History API](https://developer.salesforce.com/docs/concept/bi-asset-history.md)**


    When you edit CRM Analytics dashboards, lenses, recipes, and dataflows, CRM Analytics backs them up automatically. When you save a new version of an asset, CRM Analytics creates a snapshot of it. You can then preview snapshots and revert to previous versions using the REST History API.

- **[Run, Schedule, and Sync CRM Analytics Data with REST APIs](https://developer.salesforce.com/docs/concept/bi-run-schedule-sync-data.md)**


    You can use the CRM Analytics REST API to automate features, like running and scheduling data syncs, dataflows and recipes.
