---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ec39f32ee7b23a94b93af37766491e39ebf471cffa2736c9e854b33eb8b697e
title: Refine an Existing Semantic Model with Semantic Modeling (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_sdm_semantic_modeler_refine.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_semantic_modeler_refine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b68bb820e12cde0d8f1502abf92637987ae33083423bc8cbe44394584af05766
description: To refine an existing semantic model, simply describe the changes you need in natural language to Semantic Modeling within the model builder. Whether you’re adding calculated fields, including new data objects, or updating relationships, Semantic Modeling helps you make these modifications through natural conversation.
products:
  - Tableau Next
release: "264"
---
# Refine an Existing Semantic Model with Semantic Modeling (Beta)

To refine an existing semantic model, simply describe the changes you need in natural language to Semantic Modeling within the model builder. Whether you’re adding calculated fields, including new data objects, or updating relationships, Semantic Modeling helps you make these modifications through natural conversation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note

Semantic Modeling is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer’s sole discretion.

1. Open your existing semantic model in the Semantic Builder.
2. Click on the Agentforce icon on the top right corner. The Semantic Modeling side panel opens.
3. Select the deployed Semantic Modeling agent from your active assistant list.
4. Ask the agent to modify or update your model by describing a structural change or field addition in plain text. Here are some examples:
    - Add a calculated field by asking "Add a calculated field for average sales per product family".
    - Change a calculated field by asking "Remove the quarter value from the sum in the average revenue per store calculated field".
    - Add data objects to the model by asking "Include case and contact objects to track our custom customer service performance metrics."
5. Semantic Modeling shows its suggestion for applying your request to the semantic model. When asking to change the data objects in the semantic model, you can click **Review** to open the list of available data objects. You can change the selections if needed by checking or unchecking items. When you’re ready, click Continue to return to your conversation with Semantic Modeling.
6. Click **Continue** to accept the suggestion and apply the change, or Ignore to cancel your request.
7. Semantic Modeling notifies you when the changes are applied. You can continue the conversation or leave it at that.