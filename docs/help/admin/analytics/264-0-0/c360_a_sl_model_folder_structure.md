---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a911780abe09a2a09f99748485a7c75e952635646dc619405dfb45c1b9323c4a
title: Semantic Model Folder Structure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_model_folder_structure.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_model_folder_structure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b410b92248715abcc6105be89e9c4b40fb052a9ced2a3d0d4958c91224e578f0
description: When you retrieve a model, the extension creates a folder with organized JSON files.
products:
  - Data 360
release: "264"
---
# Semantic Model Folder Structure

When you retrieve a model, the extension creates a folder with organized JSON files.

## Folder Layout

```
My_Sales_Model/
    ├── model.json
    ├── dataObjects.json
    ├── relationships.json
    ├── calculatedDimensions.json
    ├── calculatedMeasurements.json
    ├── logicalViews.json
    ├── dimensionHierarchies.json
    ├── metrics.json
    ├── parameters.json
    ├── modelInfo.json
    ├── fieldsOverrides.json
    ├── modelFilters.json
    ├── groupings.json
    └── metadata/
       ├── orgInfo.json
       ├── positions.json
       └── groups.json
```

## Core Model Files

- `model.json` — Model metadata including API name, label, and dataspace (required)
- `dataObjects.json` — Data Model Objects (DMOs) and Data Lake Objects (DLOs) with dimensions and measurements
- `relationships.json` — Joins between data objects with cardinality and join conditions
- `modelInfo.json` — Model permissions and settings

## Calculated Fields and Business Logic

- `calculatedDimensions.json` — Dimension fields computed from expressions
- `calculatedMeasurements.json` — Measurement fields with aggregation logic
- `metrics.json` — Business metrics definitions
- `logicalViews.json` — Virtual tables created from HardJoin or Union operations

## Navigation and Filters

- `dimensionHierarchies.json` — Drill-down hierarchies for dimensions
- `parameters.json` — User-input variables for calculated fields
- `modelFilters.json` — Model-level filter definitions
- `fieldsOverrides.json` — Field-level property overrides

## Visualization and Metadata

- `groupings.json` — ERD grouping definitions for visual organization
- `metadata/orgInfo.json` — Source org tracking information
- `metadata/positions.json` — Saved ERD node positions
- `metadata/groups.json` — ERD group configuration

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)

Note Only `model.json` is required. Missing files are treated as empty. Most files use `{ "items": [...] }` format, except `groupings.json`, which uses `{ "groupings": [...] }`, and `modelInfo.json`, which is a bare object.