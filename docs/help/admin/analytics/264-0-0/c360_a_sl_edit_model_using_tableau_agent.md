---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a7de948b4baf29dc192102170bd5ad253bb902ddef9c49a07b4d42b66eecf1a
title: "Edit a Semantic Model with Tableau Agent: Semantic Modeling (Beta)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_edit_model_using_tableau_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_edit_model_using_tableau_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03f14b2b6a9d740fef712c12daea0c181d6b1b08240d227f113b64d6975aa61e
description: Ask the Tableau Agent to suggest a relationship, a description, or another change to the open semantic model. Review the edits, and then save or discard them.
products:
  - Data 360
release: "264"
---
# Edit a Semantic Model with Tableau Agent: Semantic Modeling (Beta)

Ask the Tableau Agent to suggest a relationship, a description, or another change to the open semantic model. Review the edits, and then save or discard them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;type=5&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Tableau Next editions. See <a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;type=5&amp;language=en_US" target="_blank">supported editions</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Tableau Next Licenses: Tableau Next Creator and Tableau Next Consumer. A Tableau Next Limited Consumer license doesn't include Tableau Agent: Semantic Modeling. For more information, see <a href="https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&amp;type=5&amp;language=en_US" target="_blank">Tableau Next Permission Sets and Licenses</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d6794e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6794e79 ">To use Tableau Agent: Semantic Modeling</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6794e79 ">Edit permission on the semantic data model (SDM)</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6794e79 ">To use Tableau Agent: Semantic Modeling</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6794e79 ">Access to Data 360</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)

Note Tableau Agent: Semantic Modeling is a pilot or beta service that is subject to the Beta Services Terms at Agreements - Salesforce.com or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this pilot or beta service is at the Customer's sole discretion.

Before you use Tableau Agent: Semantic Modeling, turn on **Einstein Generative AI** and **Semantic Model Curation (Beta)** in Data 360 or in Tableau Next.

- Turn On Einstein Generative AI:
    
    1. In Data 360, click the Setup icon, and then click **Setup**.
    2. In the Quick Find box, enter Einstein Setup, and then select **Einstein Setup**.
    3. Turn on **Einstein**.
    
    See [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_ai.htm&language=en_US&type=5).

- Turn On Semantic Model Curation in Data 360:
    1. In Data 360, click the Setup icon, and then click **Setup**.
    2. Select **Tableau Next** > **Tableau Next Features**.
    3. Turn on **Semantic Model Curation (Beta)**.

- Turn On Semantic Model Curation in Tableau Next:
    1. In Tableau Next, click **Administration**, and then click **Settings**.
    2. Under **General Settings**, click **Tableau Next Features**.
    3. Turn on **Semantic Model Curation (Beta)**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-semantics-264-0-0-production-enus/391e896b-2ea1-473c-93f3-eb29013af22b/images/icon_note.png)

Note Tableau Agent: Semantic Modeling appears on the new canvas. The builder opens on the new canvas. To use Tableau Agent after you switch to the classic canvas, switch back to the new canvas.

Tableau Agent applies your request to the open semantic model. Edits from Tableau Agent and edits that you make on the canvas stay pending until you save or discard them.

1. Open the semantic model in the Semantic Model Builder.
2. Select **Tableau Agent: Semantic Modeling**.
    
    Tableau Agent mode appears with suggested prompts. To exit Tableau Agent mode, select **Exit Agent Mode**.
3. Describe the change, or select a suggested prompt.
    
    When the request changes the semantic model, the canvas shows the objects and relationships that changed. When the request asks for a summary, Tableau Agent answers in the prompt.
4. Review the added and updated objects on the canvas.
    
    To see each modification that remains from the session, open **Review Changes**. To see each request that you sent in the session, open **Assistant Log**.
5. To adjust a change, edit the canvas.
    
    Your edits stay pending with the Tableau Agent changes.
6. Save your changes.
    
    The semantic model stores the pending changes. Tableau Agent stays open, and the canvas shows the saved model.
7. To drop the pending changes instead of saving them, select **Discard** before you save.
    
    The semantic model returns to the last saved version. If you leave Tableau Agent before you save, Tableau Agent drops the unsaved changes.