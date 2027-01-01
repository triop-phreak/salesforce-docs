---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32ea16eaf688527eb7d6320daf949fe208fe659d51cad67bb7d5f280e53a0506
title: Create, Extend, and Clone Models
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_create_extend_clone_models.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_create_extend_clone_models.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc806f7701bdc0b4015dca29af692c57653b98738f509574ce12ca2f70f86fbe
description: Create, extend, and clone semantic models.
products:
  - Data 360
release: "264"
---
# Create, Extend, and Clone Models

Create, extend, and clone semantic models.

Create a New Model

1. Open the Command Palette and run `Tableau Semantic: Create Model`.
2. Provide the model details.
    
    - Model and API name
    - Dataspace selection
    - Initial data objects
3. Choose a folder location.

The extension creates a model folder with the selected configuration.

## Extend an Existing Model

Create a model that inherits from a base model.

1. Open the Command Palette and run `Tableau Semantic: Extend Model`.
2. Select the base model to extend.
3. Provide a name and API name for the new model.
4. Choose a folder location.

The extension creates a model with a `base/` folder containing the inherited model definition.

## Clone a Model

Duplicate an existing model under a new name.

1. Right-click `model.json` and choose **Clone Model**.
2. Provide a new name and API name.
3. Choose a folder location.

The extension creates an independent copy of the model.