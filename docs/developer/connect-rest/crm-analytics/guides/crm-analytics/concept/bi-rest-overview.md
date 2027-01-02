---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94d9d77b526872ae5442eb86f4de92f0268eae63a6a7fd5ba33f1726eb641b46
title: CRM Analytics REST API Overview
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/crm-analytics/guides/crm-analytics/concept/bi-rest-overview.md
canonical_url: https://developer.salesforce.com/docs/platform/crm-analytics/guide/bi-rest-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a53fcc761e49bb9bb3cf74affda68add715c8a1e28692f950b276159d0fbfa43
products:
  - CRM Analytics
---

# CRM Analytics REST API Overview

> Starting in October 2026, the [API reference](https://developer.salesforce.com/docs/platform/crm-analytics/references/) is powered by OpenAPI specifications with a unified, single-page layout. The new experience brings many changes that are covered in this blog post: [Introducing a New Connect REST API Experience](https://developer.salesforce.com/blogs/2026/07/introducing-a-new-connect-rest-api-experience).

You can access CRM Analytics features such as datasets, dashboards, and lenses programmatically using the CRM Analytics REST API.

Using the CRM Analytics REST API, you can:

- Send queries directly to the CRM Analytics Platform.
- Access datasets that have been imported into the CRM Analytics Platform.
- Create and retrieve CRM Analytics lenses.
- Create, validate, and update templates for CRM Analytics apps.
- Back up and restore previous versions of CRM Analytics dashboards, lenses, and dataflows. See [Backup and Restore Previous Versions of CRM Analytics Assets with History API](https://developer.salesforce.com/docs/platform/crm-analytics/guide/bi-asset-history.md).
- Run, schedule, and sync CRM Analytics dataflows, recipes, and connections. See [Run, Schedule, and Sync CRM Analytics Data with REST APIs](https://developer.salesforce.com/docs/platform/crm-analytics/guide/bi-run-schedule-sync-data.md)
- Retrieve a list of dataflow job nodes and details for each individual node.
- Access XMD information.
- Create and retrieve standard datasets.
- Retrieve a list of dataset versions.
- Convert Data 360 data model objects to datasets.
- Create and retrieve CRM Analytics apps.
- Create, update, and retrieve CRM Analytics dashboards.
- Retrieve a list of dependencies for an application.
- Determine what features are available to the user.
- Work with and schedule Trend in CRM Analytics report snapshots.
- Manipulate synced datasets, also known as connected objects.
- Get, add, update, and delete ‘eclair’ geo map charts.
- Work with data connectors.
- Retrieve or update recipe metadata. See [Build, Manage, Schedule, and Run Recipes with REST APIs](https://developer.salesforce.com/docs/atlas.en-us.salesforce_recipes_api.meta/salesforce_recipes_api/sforce_build_manage_recipes.htm)
- Discover whether objects and particular dataset versions have support for sharing inheritance.
- Create, update, and retrieve auto-install requests for embedded CRM Analytics applications.
- Create and retrieve collections of CRM Analytics resources.
- Create, update, and retrieve email subscriptions for updates on important analytics.
- Create and retrieve watchlists to track important metrics.
- Test JSON template transformation rules.
- Retirive analytics assets and asset files.
- Download a CRM Analytics dashboard or lens or a Lightning Experience dashboard or report as an image or PDF. For more information see, the [Analytics Download](https://developer.salesforce.com/docs/atlas.en-us.api_analytics.meta/api_analytics/analytics_api_download_reference_resource.htm) resource in the Salesforce Reports and Dashboards REST API Developer Guide.
- Get Einstein Discovery predictions on Salesforce objects and more via the `smartdatadiscovery` API. For more information, see the [Einstein Discovery REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest_sdd.meta/bi_dev_guide_rest_sdd/bi_rest_sdd_overview.htm).
- Access Search Insights features via the `autonomous-analtyics` API. For more information, see the [Search Insights REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_rest_aa.meta/bi_dev_guide_rest_aa/bi_rest_aa_overview.htm).

The CRM Analytics REST API is based on the Connect REST API and follows its conventions. For more information about the Connect REST API, see the _[Connect REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_what_is_chatter_connect.htm)_.

- **[CRM Analytics Connect REST API Release Notes](https://developer.salesforce.com/docs/platform/crm-analytics/reference/rest/bi-rest-releasenotes.md)**


    Use the Salesforce Release Notes to learn about the most recent updates and changes to the CRM Analytics Connect REST API.

- **[Connect REST API Authorization](https://developer.salesforce.com/docs/platform/crm-analytics/guide/bi-rest-authentication.md)**


    Connect REST API uses OAuth to securely identify your application before connecting to Salesforce.

- **[CRM Analytics Lightning Web Components](https://developer.salesforce.com/docs/platform/crm-analytics/guide/bi-rest-lwc.md)**


    Use CRM Analytics Lightning Web Components to retrieve data and metadata for CRM Analytics assets, execute queries, and schedule data syncs for recipes and dataflows.

- **[API End-of-Life Policy](https://developer.salesforce.com/docs/platform/crm-analytics/guide/bi-rest-api-rest-eol.md)**


    Salesforce is committed to supporting each API version for a minimum of three years from the date of first release. In order to mature and improve the quality and performance of the API, versions that are more than three years old might cease to be supported.
