---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22d0077e636f44009d70cac3e12539c76f0c1f4f2177da27ec5b12dafb0bc11c
title: Tableau Next MCP Beta Server Tool Reference (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_tableau_next_mcp_beta_server_tool_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_tableau_next_mcp_beta_server_tool_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 426bbb8461f6a90ade2c96c1a4ac14d554e419687dbc203759d72db7983907c0
description: This reference contains beta tools for Tableau Next Model Context Protocol (MCP) Server. Each tool is organized by its category in alphabetical order
products:
  - Tableau Next
release: "264"
---
# Tableau Next MCP Beta Server Tool Reference (Beta)

This reference contains beta tools for Tableau Next Model Context Protocol (MCP) Server. Each tool is organized by its category in alphabetical order

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note Tableau Next MCP Beta Server is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/customer-agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## Connect

 
| Tool / Skill | Description |
| --- | --- |
| create\_data\_model\_object | Create a new Data Model Object (DMO) in Data 360. **Tool 1** of the two-tool DMO-from-DLO flow. |
| create\_data\_stream | Create a Data Stream and its associated DLO in a single call, for a file or database source. |
| create\_dlo\_to\_dmo\_mapping | Create the 1:1 field map linking a DLO to a DMO. **Tool 2** of the two-tool DMO-from-DLO flow. Not idempotent. |
| create\_file\_data\_stream | Create a file-based Data Stream and its associated DLO in a single call. Step 5 of the file-upload flow. Defaults to also creating a DMO. |
| delete\_connection | Permanently delete a CDP data connection by its ID. |
| generate\_presigned\_credential | Generate a presigned S3 PUT URL for uploading a CSV or Excel file. Step 1 of the file-upload flow. |
| get\_connection | Retrieve the full record for a single CDP data connection by its ID. |
| get\_data\_stream | Retrieve status and details of a Data Stream. Poll after run\_data\_stream to track ingestion progress. |
| get\_upload\_connection | Retrieve the singleton UploadedFiles connection for this org. Step 3 of the file-upload flow. |
| infer\_file\_schema | Infer column names and data types from an uploaded file. Step 4 of the file-upload flow. Present to the user for confirmation before creating the stream. |
| list\_connections | Enumerate CDP data connections of a given connector type in the org. |
| list\_data\_connection\_objects | Enumerate objects available in a connection: Excel sheet names or database tables. |
| list\_file\_sheets | Enumerate sheet names in an uploaded Excel file. Use before infer\_file\_schema when the source is Excel. |
| run\_data\_stream | Trigger ingestion of the uploaded file into the DLO. Step 6 of the file-upload flow. The stream must be in Active status before you call this tool. |
| test\_existing\_connection | Test whether an existing CDP data connection is reachable and its credentials still work. |

## Dashboard

 
| Tool / Skill | Description |
| --- | --- |
| add\_dashboard\_page | Add a new page to an existing dashboard's layout. Handles read-modify-write internally. |
| add\_global\_filter\_to\_dashboard | Add a global filter widget to a dashboard backed by a Semantic Model field. Handles read-modify-write internally. |
| add\_widget\_to\_dashboard | Add a widget (viz, text, filter, image, or metric) to a dashboard and place it on the grid atomically. |
| create\_dashboard | Create a new Tableau Next dashboard in the current org. |
| delete\_dashboard | Delete a Tableau Next dashboard. This action is permanent and can't be undone, so proceed with caution. |
| get\_dashboard | Retrieve a single dashboard's full metadata, including layout, widgets, owning workspace, and URL. |
| list\_dashboards | Enumerate Tableau Next dashboards (metadata only) for discovery in the current org. |
| remove\_dashboard\_page | Remove a page (and its widgets) from a dashboard by 0-based page index. Handles read-modify-write internally. |
| remove\_widget\_from\_dashboard | Remove a widget and all its layout placements from a dashboard atomically. |
| update\_dashboard | Update an existing dashboard by replacing the full record. Call get\_dashboard first, then send back the full widgets and layouts, including your changes, in a single update\_dashboard call. If you send only your changes, the update overwrites the dashboard with just those changes. |

## Promote and Reuse

 
| Tool / Skill | Description |
| --- | --- |
| create\_promotion\_pull\_request | Download the metadata package for a completed Promotion request and create a pull request. Prerequisite: the packageExportStatus field must be Ready. |
| create\_reuse\_promotion\_request | Create a Reuse (pull a production asset into a personal org) or Promotion (package a personal org asset for production) request. |
| get\_promotion\_reuse\_request | Retrieve a single Reuse or Promotion request by ID. Use to poll status through its lifecycle. |
| list\_promotion\_reuse\_requests | Enumerate Reuse (or Promotion) requests in the current org with optional filters. Always pass requestType=reuse to scope results. |

## Query

 
| Tool / Skill | Description |
| --- | --- |
| run\_query | Execute a PostgreSQL-like Hyper SQL query against Data Cloud DLOs and DMOs and return the first result chunk. |
| run\_semantic\_query | Trigger a structured query against a Tableau Next Semantic Data Model and return tabular results. |

## Search Assets

 
| Tool / Skill | Description |
| --- | --- |
| browse\_data\_assets | Browse and discover data assets across all types by keyword or asset type. Primary discovery endpoint for DLOs, DMOs, Calculated Insight Objects (CIOs), dashboards, visualizations, workspaces, and Semantic Data Models (SDMs). |

## Semantic Modeling

 
| Tool / Skill | Description |
| --- | --- |
| add\_semantic\_model\_calculated\_dimension | Add a calculated dimension (derived categorical TuA expression) to a semantic model. |
| add\_semantic\_model\_calculated\_measure | Add a calculated measure (derived numeric TuA expression) to a semantic model. |
| add\_semantic\_model\_data\_object | Add a data object (entity or table—DLO, DMO, or CIO) to a semantic model. Prefer DMOs over raw DLOs. |
| add\_semantic\_model\_dimension | Add a raw dimension (categorical, date, or text column) to a data object in an SDM. |
| add\_semantic\_model\_measure | Add a raw measure (numeric aggregation column) to a data object in an SDM. |
| add\_semantic\_model\_metric | Add a business metric or KPI to a semantic model. timeDimensionReference is required, even for non-time aggregations. |
| add\_semantic\_model\_parameter | Add a parameter (dynamic filter input) to a semantic model. |
| add\_semantic\_model\_relationship | Add a relationship (join) between two data objects in a semantic model. joinType must be Auto for model-level relationships. |
| classify\_analytics\_interactions | Update one or more analytics classifications in a single request. Supports single or batch classification updates. |
| classify\_answer | Verify (create as a VQ), reject as inaccurate, or update the classification of one or more classifications. |
| create\_analytics\_utterances | Create one or more analytics utterance records. Creates the question only, without an interaction or agent response. |
| create\_semantic\_model | Create a new SDM in the current org. |
| create\_semantic\_model\_calculated\_dimension | Create a new derived grouping field using if-else logic and model-level field references. |
| create\_semantic\_model\_calculated\_measure | Create a new derived numeric field in an SDM using IIF logic and standard aggregation functions. |
| create\_semantic\_model\_data\_object | Create a new data object within a semantic model. Use this tool to add an existing Data Cloud object (DMO, DLO, or CIO) as a new entity that can participate in relationships, metrics, and other semantic definitions. |
| create\_semantic\_model\_logical\_view | Create a logical view (a pre-joined, filtered, or union-shaped virtual table) on a semantic model. |
| create\_semantic\_model\_metric | Create a new business metric within a semantic model. Use this tool to define a new metric that tracks a measure over a specific time dimension, with filters and other properties. |
| create\_semantic\_model\_relationship | Create a new relationship between data objects within a semantic model. Use this tool to define the join criteria between data objects for querying and analysis. |
| delete\_analytics\_utterances | Delete multiple analytics utterances by their API names. Deletes the question only. |
| delete\_semantic\_model | Delete a semantic model and all its definitions. This action is permanent and can't be undone, so proceed with caution. |
| delete\_semantic\_model\_calculated\_dimension | Delete a calculated dimension from an SDM. This action is permanent and can't be undone, so proceed with caution. |
| delete\_semantic\_model\_calculated\_measure | Delete a calculated measure from an SDM. This action is permanent and can't be undone, so proceed with caution. |
| delete\_semantic\_model\_data\_object | Delete a data object from a semantic model. You can optionally cascade-delete dependent relationships. |
| delete\_semantic\_model\_logical\_view | Delete a logical view from a semantic model. |
| delete\_semantic\_model\_metric | Delete a metric or KPI from an SDM. This action is permanent and can't be undone, so proceed with caution. |
| delete\_semantic\_model\_parameter | Permanently delete a parameter from a semantic model. |
| delete\_semantic\_model\_relationship | Delete a relationship (join) from an SDM. This action is permanent and can't be undone, so proceed with caution. |
| generate\_descriptions | Auto-generate human-readable descriptions for fields, measures, or data objects lacking them. Enriches model metadata so agents better understand field semantics without manual authoring. |
| generate\_questions | Auto-generate test questions for a semantic model to help maintain agent accuracy. |
| get\_analytics\_full\_interaction | Get a single analytics full interaction (utterance, classification, and sample interaction) by utterance API name. |
| get\_analytics\_utterance | Get a single analytics utterance by API name. Returns question text and metadata only. |
| get\_dlo\_to\_dmo\_mapping\_status | Check the status of a data mapping between a raw data source (DLO) and a modeled business object (DMO). |
| get\_semantic\_model | Retrieve the full profile of one semantic model. Pass includeModelContent=true for a complete snapshot in a single call. |
| get\_semantic\_model\_calculated\_dimension | Retrieve the full formula and data type definition for a specific calculated dimension. |
| get\_semantic\_model\_calculated\_measure | Retrieve the full calculation details for a numeric derived field, including aggregation types. |
| get\_semantic\_model\_data\_object | Retrieve the complete definition of a specific data object within a semantic model, including its metadata, fields, measures, and dimensions. Use this tool when you need the full details of a single data object. |
| get\_semantic\_model\_logical\_view | Retrieve the structure (data objects, joins, and filters) of one logical view in an SDM. This tool is read-only—no create\_logical\_view tool exists. |
| get\_semantic\_model\_metric | Retrieve the full definition of one metric or KPI in an SDM. |
| get\_semantic\_model\_relationship | Retrieve the complete definition of a specific relationship, including the connected data objects, join conditions, cardinality, and other relationship metadata. |
| list\_analytics\_interactions | Retrieve a paginated list of analytics full interactions (question-and-answer pairs) with optional filtering. Returns all questions across all models in a single call. |
| list\_semantic\_model\_calculated\_dimensions | Enumerate calculated dimensions (formula-based grouping fields) in an SDM. |
| list\_semantic\_model\_calculated\_measures | Enumerate calculated measures (formula-based numeric fields) in an SDM. |
| list\_semantic\_model\_data\_objects | Enumerate data objects (entities) defined in a semantic model. |
| list\_semantic\_model\_dependencies | Show how the definitions in a semantic model depend on each other. For a given model, return a map of what each definition—calculated dimension, calculated measure, metric, or relationship—depends on. |
| list\_semantic\_model\_dimensions | Enumerate raw dimensions for a specific data object in an SDM. |
| list\_semantic\_model\_measures | Enumerate raw measures for a specific data object in an SDM. |
| list\_semantic\_model\_metrics | Enumerate business metrics or KPIs defined in an SDM. Returns full metric definitions. |
| list\_semantic\_model\_parameters | Enumerate parameters (dynamic filter or range inputs) defined on a semantic model. |
| list\_semantic\_model\_relationships | Enumerate relationships (joins) between data objects in a semantic model. |
| list\_semantic\_models | Enumerate Semantic Data Models available to the caller, with optional filtering. |
| run\_regression\_evaluator | Run the evaluator on a given existing question that has a response (actual) and an expected query, given by the user or stored in the database. |
| scan\_relationships | Suggest relationships between data objects in a semantic model. Identifies missing or implicit relationships to improve agent query accuracy. |
| scan\_similarities | List similar fields, measures, or dimensions across data objects in a semantic model. Identifies redundant or ambiguous fields that can confuse agents. |
| update\_analytics\_utterance | Update an analytics utterance by API name (for example, update the utterance text, model API name, agent type, or source type). |
| update\_and\_classify\_analytics\_interaction | Update an analytics interaction-with-classification record by classification ID (for example, update sample interaction data or agent response). |
| update\_semantic\_model | Update model-level properties of a semantic model, such as the label, description, categories, or business preferences. This tool doesn't update fields or relationships. |
| update\_semantic\_model\_calculated\_dimension | Modify the formula or metadata of an existing calculated dimension. |
| update\_semantic\_model\_calculated\_measure | Modify the expression or properties of an existing calculated measure. |
| update\_semantic\_model\_data\_object | Update the definition or metadata of an existing data object within a semantic model. Use this tool to modify the metadata, fields, or filters of a single data object. |
| update\_semantic\_model\_dimension | Update a dimension on a data object. This is a sparse update. |
| update\_semantic\_model\_logical\_view | Update entity-level properties, such as the description or filters, of a logical view. |
| update\_semantic\_model\_measure | Update a measure on a data object. This is a sparse update. |
| update\_semantic\_model\_metric | Update a metric or KPI using a full PUT replace. Resend the label, measurementReference, timeDimensionReference, and insightsSettings values with every call. |
| update\_semantic\_model\_parameter | Update a parameter on a semantic model. This is a full replacement, not a partial patch. |
| update\_semantic\_model\_relationship | Update an existing relationship within a semantic model, such as its join definition, cardinality, or metadata. |

## Sharing and Access

 
| Tool / Skill | Description |
| --- | --- |
| add\_asset\_share | Add a share grant (viewer, editor, or owner) for a Tableau Next asset to a user or group. |
| list\_asset\_shares | Enumerate all share records (who has access and at what level) for an asset. |
| remove\_asset\_share | Remove a specific user's or group's access to a Tableau Next asset. |
| search\_users\_and\_groups | Search users and groups by name or email to resolve IDs for sharing. |
| update\_asset\_share | Update the access level (viewer, editor, or owner) of existing shares on an asset. |

## Visualization

 
| Tool / Skill | Description |
| --- | --- |
| create\_comparative\_viz | Create a Bar-mark visualization ranking entities by a measure, sorted in descending order. Optionally add a color breakdown for stacked bars. |
| create\_compositional\_viz | Create a Donut-mark visualization splitting one measure into slices by a dimension (parts of a whole). |
| create\_relationship\_viz | Create a Circle-mark scatter visualization plotting two measures against each other with a required point dimension. |
| create\_timeseries\_viz | Create a Line-mark visualization plotting one measure over time with an optional color breakdown. |
| create\_visualization | Create a new visualization from a semantic model using natural-language specifications. Returns a rendered visualization with the specified chart type, fields, and styling. |
| delete\_visualization | Delete a Tableau Next visualization. This action is permanent and can't be undone, so proceed with caution. |
| edit\_visualization | Create a new visualization from a semantic model using natural-language specifications. Returns a rendered visualization with the specified chart type, fields, and styling. |
| get\_visualization | Retrieve a single visualization's full metadata, including encoding spec and filters. |
| list\_visualizations | Enumerate visualizations or worksheets (metadata only) across the current org. |
| render\_visualization | Search for existing visualizations using keywords or criteria and return rendered results. Combines discovery and display in a single operation. |
| show\_dashboard | Search for existing dashboards using keywords or criteria and return rendered results. Combines discovery and display in a single operation. |

## Workspace

 
| Tool / Skill | Description |
| --- | --- |
| add\_workspace\_asset | Add an existing org asset to a workspace by asset ID and asset type. Re-adds return a 304 status silently. |
| create\_workspace | Create a new Tableau Next workspace in the current org. |
| delete\_workspace | Delete a workspace. This action is permanent and can't be undone, so proceed with caution. Cascade-deletes all Created-typed assets, including dashboards, visualizations, and SDMs. |
| list\_workspace\_assets | Enumerate assets, including dashboards, visualizations, and semantic models, scoped to a specific workspace. |
| list\_workspaces | Enumerate workspaces, or fetch one by ID. Returns the ID, name, label, permissions, and URL. |
| remove\_workspace\_asset | Remove an asset reference from a workspace. This removes the link only and doesn't delete the underlying asset. |