---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f124de448dc861b5ba9bc52c96ea5679e962e619736d09507f6a6be6ed05abd6
title: Create a Semantic Model with Semantic Modeler (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_sdm_semantic_modeler_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_semantic_modeler_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60d218b328f2955bc4a2ad2732d897667b2f6155ede0a63fc0058f5539bfaf31
description: To create a semantic model, simply describe your analytic goals and business logic in natural language to the Semantic Modeler.
products:
  - Tableau Next
release: "264"
---
# Create a Semantic Model with Semantic Modeler (Beta)

To create a semantic model, simply describe your analytic goals and business logic in natural language to the Semantic Modeler.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note

Semantic Modeler is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer’s sole discretion.

**Method 1: Generate a Semantic Model Through Conversation with the Semantic Modeler**

1. Open your workspace.
2. Click on the **Agentforce** icon on the top right corner. The Agentforce panel side panel opens.
3. Select the deployed Semantic Modeler agent from your active assistants list.
4. In the prompt input field, type a clear description of your analytic goals and business logic. For example: "Create a semantic model to track store performance analysis and quarterly revenue data across our retail locations".
5. Press enter or click **Submit** to start generating the semantic model.
6. Semantic Modeler shows the relevant data objects it recommends adding to the model.
    - Click **Review** to open the list of available data objects. You can change the selections if needed by checking or unchecking items. When you’re ready, click **Continue** to return to your conversation with Semantic Modeler.
    - Click **Continue** to create the semantic model with the suggested data objects.
    - Click **Ignore** to cancel the generation.
7. Semantic Modeler runs in a new tab, while you can continue working in your workspace. It automatically adds the required relationships and calculated field formulas to the model while generating it.
8. Semantic Modeler notifies you in the Agentforce panel that it’s done and shows a summary of the semantic definition added to the new model. The finished model is ready for use and is added directly to your semantic models list.

## Method 2: Generate a Semantic Model with a Single Prompt

1. From your active user workspace, click **Add** and select **Semantic Model**.
2. In the configuration window and select **From Data Object** .
3. Click **Generate with Data Pro** to expand the description field.
4. Describe your business requirements and analytic goals in natural language. For example: "Build a model for order management details".
5. Click **Suggest Data Objects** (marked with the double-spark icon).
6. Review the list of available data objects. You can change the selections if needed by checking or unchecking items. Click **Show Selected** to clear the list of data objects that aren’t selected. You can can also click **Clear Selection** to start selecting from scratch. Click **Suggest Data Objects** again to reset the list to Semantic Modeler’s original recommendations and undo your changes.
7. Click **Create**. Semantic Modeler runs in a new tab, while you can continue working in your workspace. It automatically adds the required relationships and calculated field formulas to the model while generating it.
8. Semantic Modeler notifies you in the Agentforce panel that it’s done and shows the details of the new model. The finished model is also added directly to your semantic models list.