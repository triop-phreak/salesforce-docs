---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e891af1b0ac3c38de9520480fb87d7866b784dd83f2fe84f7bf0d701bd6d5130
title: Accelerate Predictive Model Setup with Preconfigured Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2026_summer_predictive_model_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_predictive_model_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7779fb8ff106b5995f2e4f6ecc241c09efe13cbfbcc55d20a5aeec3aa72302c
description: Before you train a predictive model, specify a preconfigured template in Model Builder instead of building from scratch. Templates are available only for specific use cases. When you select an available template, Model Builder prepopulates the model details, variables, filter conditions, and a recommended algorithm to help you train an accurate model faster. You can review and customize these settings in the guided setup flow before training the model.
products:
  - Cross Cloud
release: "264"
---
# Accelerate Predictive Model Setup with Preconfigured Templates

Before you train a predictive model, specify a preconfigured template in Model Builder instead of building from scratch. Templates are available only for specific use cases. When you select an available template, Model Builder prepopulates the model details, variables, filter conditions, and a recommended algorithm to help you train an accurate model faster. You can review and customize these settings in the guided setup flow before training the model.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Data 360.

**When:** This functionality is available starting in August 2026.

**Why:** Creating a model from scratch requires you to define every input, filter, and algorithm on your own. When you create a model from a template, you have a working starting point that reflects specific use cases.

- Start with a set of prediction inputs and filters, and then customize them to fit your data.
- Review your selections before training, and edit steps in the guided setup flow.

**How:** In Data Cloud, from the AI Models tab, click **Add Predictive Model**. Select **Create from Template**, choose a template, and then follow the steps in the guided setup flow.