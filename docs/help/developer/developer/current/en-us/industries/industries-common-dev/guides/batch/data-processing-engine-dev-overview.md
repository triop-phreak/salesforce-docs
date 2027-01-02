---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 854d552d450e182bee02de750df95eed31fdc5f6e9c4eec120e70d99c53a69be
title: Data Processing Engine
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/batch/data-processing-engine-dev-overview.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/data-processing-engine-dev-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33af7911c28819a644bc13fb1254f04a1c559e94f4013f58e6da5713f9f29959
products:
  - Industry Solutions
---

# Data Processing Engine

Transform data that's available in your Salesforce org and write back the transformation results as new or updated records. You can transform the data for standard and custom objects. Data Processing Engine consists of a Tooling API object, a standard object, a Metadata API, and an invocable action. You can use these to view, create, edit, and run Data Processing Engine definitions.

| Required Editions                                                                                                         |
| ------------------------------------------------------------------------------------------------------------------------- |
| Available in: Lightning Experience                                                                                        |
| Available in: [View product and edition availability.](https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm) |

- **[Data Processing Engine Tooling API Objects](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/data-processing-engine-setup-object.md)**

  Data Processing Engine consists of one Tooling API object, BatchCalcJobDefinition. Use this object to create and edit a Data Processing Engine definition.

- **[Data Processing Engine Standard Object](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/data-processing-engine-standard-object.md)**

  Data Processing Engine contains one standard object, BatchCalcJobDefinitionView. Use this object to view all the Data Processing Engine definitions available in your Salesforce org, including file-based definitions.

- **[Data Processing Engine Metadata API](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/dpe-metadata.md)**

  Use a Metadata API to create, update, and activate Data Processing Engine definitions.

- **[Data Processing Engine Invocable Actions](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/dpe-actions-parent.md)**

  Run an active Data Processing Engine definition. For more information on custom invocable actions, see **[REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_actions_invocable.htm)** and **[Actions Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_action.meta/api_action/actions_intro.htm)**.
