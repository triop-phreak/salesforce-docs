---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cc027eefa374a21c3cd54f7637b617df5ecf2c8abd66a7eeee0228fa976db68
title: "Using Tableau Agent: Semantic Modeling in Tableau Semantics (Beta)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_tableau_agent_semantic_modeling_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_tableau_agent_semantic_modeling_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec74fb6e125e1427aa96f874de0f1bf8061bb20c6e400b7869ed6da4d87821e7
description: Tableau Agent suggests a refinement or applies the change you describe to an open semantic model. Those edits stay unsaved until you save or discard them.
products:
  - Data 360
release: "264"
---
# Using Tableau Agent: Semantic Modeling in Tableau Semantics (Beta)

Tableau Agent suggests a refinement or applies the change you describe to an open semantic model. Those edits stay unsaved until you save or discard them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;type=5&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Tableau Next editions. See <a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;type=5&amp;language=en_US" target="_blank">supported editions</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Tableau Next Licenses: Tableau Next Creator and Tableau Next Consumer. A Tableau Next Limited Consumer license doesn't include Tableau Agent: Semantic Modeling. For more information, see <a href="https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&amp;type=5&amp;language=en_US" target="_blank">Tableau Next Permission Sets and Licenses</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)

Note Tableau Agent: Semantic Modeling is a pilot or beta service that is subject to the Beta Services Terms at Agreements - Salesforce.com or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this pilot or beta service is at the Customer's sole discretion.

## About Tableau Agent: Semantic Modeling

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)

Note Tableau Agent: Semantic Modeling appears on the new canvas. The builder opens on the new canvas. To use Tableau Agent after you switch to the classic canvas, switch back to the new canvas.

Tableau Agent is the assistant in the Semantic Model Builder. You describe a change to the open semantic model, and Tableau Agent applies that change. You also edit the canvas in the same session. Edits from Tableau Agent and edits that you make on the canvas stay pending until you save or discard them. When you discard, the semantic model returns to the last saved version. If you leave Tableau Agent before you save, Tableau Agent drops the unsaved changes. A save or a discard applies to every pending edit from that session.

**Review Changes** lists each modification that remains from the session, such as an added data object. A change that you add, update, and then remove leaves no entry in **Review Changes**. **Assistant Log** lists each request that you sent in the session. Use **Review Changes** to see what still differs from the last save. Use **Assistant Log** to see what you asked Tableau Agent to do.

Tableau Agent answers and changes only the open semantic model. With read access, or when the model is in preview, Tableau Agent answers and leaves the model unchanged.

**Model Health** is unavailable while Tableau Agent is open. The **Optimize Model** panel shows **Model Health**: **Disabled** and **Unavailable** in Tableau Agent mode. Ask Tableau Agent for relationship suggestions and descriptions.

To edit or refine a semantic model using Tableau Agent, apply a change, see [Edit a Semantic Model with Tableau Agent: Semantic Modeling (Beta)](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_edit_model_using_tableau_agent.htm&release=264.0.0&type=5 "Ask the Tableau Agent to suggest a relationship, a description, or another change to the open semantic model. Review the edits, and then save or discard them.").

- **[Edit a Semantic Model with Tableau Agent: Semantic Modeling (Beta)](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_edit_model_using_tableau_agent.htm&release=264.0.0&type=5)**  
    Ask the Tableau Agent to suggest a relationship, a description, or another change to the open semantic model. Review the edits, and then save or discard them.