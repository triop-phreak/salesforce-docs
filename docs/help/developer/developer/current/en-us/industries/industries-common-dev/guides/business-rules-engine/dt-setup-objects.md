---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b4c9b7f38f68945612b36abd17b579f55cad951545a17d06bbca8fd734d533a
title: Decision Table Tooling API Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/dt-setup-objects.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/dt-setup-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c95914ca25b1a9c5bfca52223de88f3bd64eefc61ebdb59be7a4322e57c9af2
products:
  - Industry Solutions
---

# Decision Table Tooling API Objects

Use Tooling API objects to create, update, and activate decision tables. Dataset links can also be created and associated with decision tables using Tooling API objects.

| Required Editions                                                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------- |
| Available in: Lightning Experience                                                                                                          |
| Available in: Decision Table is available with Enterprise, Unlimited, and Performance Editions with Loyalty Management or Rebate Management |

- **[Decision Table Data Model](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/decision-table-data-model.md)**

  Before you start using the Decision Table Tooling API objects, here's a representation of the data model.

- **[DecisionTable](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-decisiontable.md)**

  Represents the information about a decision table. This object is available in API version 51.0 and later.

- **[DecisionTableDatasetLink](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-decisiontabledatasetlink.md)**

  Represents a dataset link associated with a decision table. Use dataset links in a decision table to select an object whose records the decision table must evaluate and provide outcomes for. This object is available in API version 51.0 and later.

- **[DecisionTableParameter](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-decisiontableparameter.md)**

  Represents an input or output field in a decision table. An input field is a field in the business rule object or custom metadata type that contains values used by the decision table to evaluate records and values. An output field is a field in the business rule object or custom metadata type that contains the values provided as outcomes for a rule. This object is available in API version 51.0 and later.

- **[DecisionTblDatasetParameter](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-decisiontbldatasetparameter.md)**

  Represents the mapping between a decision table parameter and a field of the object selected in the dataset link. This mapping allows the decision table to know which object fields from the dataset link must be evaluated by the input fields of the decision table. This object is available in API version 51.0 and later.

- **[DecisionTableSourceCriteria](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/lookup-tables/tooling-api-objects-decisiontablesourcecriteria.md)**

  Represents the fields and values from a data source that are used to define the condition logic of the data that's used in a decision table. This object is available in API version 59.0 and later.
