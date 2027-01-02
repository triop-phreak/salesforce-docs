---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d40ac5f237e99b480770b301f46c593aff7826ef876528544e411e11f9b4659b
title: Lookup Tables Metadata API Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/lookup-tables/lookup-tables-metadata-api-parent.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/lookup-tables-metadata-api-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d493f3758727c3dc5ab1316bdaea4519fc6d12265b5654cf797402540eec8879
products:
  - Industry Solutions
---

# Lookup Tables Metadata API Types

Metadata API enables you to access some types and feature settings that you can customize in the user interface.

The following list links to reference information for these metadata types.

- [DecisionMatrixDefinition](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_decisionmatrixdefinition.htm)

  Represents a definition of a decision matrix.

- [Flow](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_visual_workflow.htm)

  Represents the metadata associated with a flow that encompasses the flow's structure, logic, and run-time behavior.

  - [Flow for Lookup Tables](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/lookup-tables-flow-metadata-api.md)

    Business Rules Engine exposes additional actionType values for the FlowActionCall Metadata type.

- [DecisionTable](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_decisiontable.htm)

  Represents the information about a decision table.

- [DecisionTableDatasetLink](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_decisiontabledatasetlink.htm)

  Represents the information about a dataset link associated with a decision table. In a dataset link, select an object for whose records, the decision table must provide an outcome. This type extends the Metadata metadata type and inherits its fullName field.

**See Also**

- [_Metadata API Developer Guide_: Understanding Metadata API](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)
