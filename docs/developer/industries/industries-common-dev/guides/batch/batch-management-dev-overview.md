---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: caa280d5ac97f5da42c659acb1398caf318c06c40b8c0cde3ce9b65d5fd4455a
title: Batch Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/batch/batch-management-dev-overview.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/batch-management-dev-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5246199377ae3b50dda8651c2500715bb18333945e16f949560a4a37b0f0e567
products:
  - Industry Solutions
---

# Batch Management

Automate the processing of records in scheduled flows. You can process a high volume of standard and custom object records. Batch Management consists of three Tooling API objects, a standard object, a Metadata API, and an invocable action. You can use these resources to view, create, edit, and run Batch Management jobs.

| Required Editions                                                                                                                              |
| ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Available in: Lightning Experience                                                                                                             |
| Available in: [View product and edition availability.](https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm) |

- **[Batch Management Tooling API Objects](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/batch-management-setup-object.md)**

  You can use the Batch Management Tooling API object to view the settings of Batch Management jobs.

- **[Batch Management Standard Objects](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/batch-management-standard-object.md)**

  Batch Management contains a standard BatchProcessJobDefinitionView object, which you can use to view all the batch jobs available in your Salesforce org, including file-based jobs.

- **[Batch Management Metadata API](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/batch-metadata.md)**

  Use a Metadata API to create, update, and activate Batch Management jobs.

- **[Batch Management Invocable Actions](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/batch-mgt-actions-parent.md)**

  Run an active Batch Management job definition. For more information on custom invocable actions, see **[REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_actions_invocable.htm)** and **[Actions Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_action.meta/api_action/actions_intro.htm)**.
