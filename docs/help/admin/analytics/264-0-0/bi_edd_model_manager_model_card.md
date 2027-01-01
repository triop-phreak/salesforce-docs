---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 723a334e654ab2959e261ad78e56b1f9b1a7553bb791b439d9f99ce2ea8416a7
title: Configure the Model Card for a Prediction Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_model_manager_model_card.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_model_card.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8af332e708985a31a405a1eaf227b300aa1fd6df14c09948dda5d8b8ebddc65
description: Model cards help you document and communicate important usage information about your predictions. A model card shows statistics associated with the data that’s used to train the model. It can also show any optional explanations you provide about the prediction’s intended use, design assumptions, target audience, capabilities and limitations, and other relevant information. Disclosing these details helps users to understand predictions and differentiate among multiple predictions. Then they can make ethical, informed decisions about whether a prediction suits their use case.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Configure the Model Card for a Prediction Definition

Model cards help you document and communicate important usage information about your predictions. A model card shows statistics associated with the data that’s used to train the model. It can also show any optional explanations you provide about the prediction’s intended use, design assumptions, target audience, capabilities and limitations, and other relevant information. Disclosing these details helps users to understand predictions and differentiate among multiple predictions. Then they can make ethical, informed decisions about whether a prediction suits their use case.

To enable and configure a model card:

1. [View a Prediction Definition](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_model_manager_view.htm&release=264.0.0&type=5 "Manage a prediction definition and its associated models.") in Model Manager.
2. To add a model card, click **\+ Model Card**. To edit an existing one, click **\+ Edit Model Card**.
    
    ![Edit Model Card button in Model Manager](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_manager_model_card_edit_button.png)
3. Specify the title for the model card (required).
    
    ![Model Card edit form](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_manager_model_card_edit.png)
4. Specify any other information you want to provide about the model. Empty fields are not displayed to the user.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d174569e94">Section</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d174569e97">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d174569e94 ">
                  <strong class="uicontrol">Intended Use</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174569e97 ">Describe the intended use, intended users, and out of scope use
                  cases.</td>

              </tr>
              <tr class="">
                <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d174569e94 ">
                  <strong class="uicontrol">Factors</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174569e97 ">Describe factors associated with prediction performance.</td>

              </tr>
              <tr class="">
                <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d174569e94 ">
                  <strong class="uicontrol">Training Metrics</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174569e97 ">
                  <p>Shows model metrics for when the model was trained.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> For multiclass
                        classification models, select any classes that you want to show in the model
                        card. For each selected class, Einstein displays individual training metrics
                        on the model card.</div>
                    </div>
                  </div>
                </td>

              </tr>
              <tr class="">
                <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d174569e94 ">
                  <strong class="uicontrol">Training Data</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174569e97 ">Describe relevant data sources, design motivation, and data prep for the
                  training data.</td>

              </tr>
              <tr class="">
                <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d174569e94 ">
                  <strong class="uicontrol">Ethical Considerations</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174569e97 ">Describe any ethical considerations associated with the design of this
                  model.</td>

              </tr>
              <tr class="">
                <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d174569e94 ">
                  <strong class="uicontrol">Caveats and Recommendations</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174569e97 ">Describe other issues or concerns regarding this model.</td>

              </tr>
              <tr class="">
                <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d174569e94 ">
                  <strong class="uicontrol">Additional Information</strong>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d174569e97 ">Describe additional resources and provide citation details.</td>

              </tr>
            </tbody>
          </table>
5. If a prediction definition contains multiple models, to see details about a different model, select the model name from the **Show details for model** list.
    
    ![Show details for a different model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_manager_model_card_model_details.png)
6. To see a preview of your settings, enable **Preview model card**.
    
    ![Preview the model card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_manager_model_card_preview.png)
7. Save your changes.
8. To share a model card, download it as a .pdf file. Choose **View Model** from the Edit Model Card menu, and then click **Download**.
    
    ![Download the model card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_manager_model_card_view.png)
9. To allow users to view the model card on a Lighting record page, edit the page in Lightning App Builder, configure the Einstein Prediction component, enable **Include link to model card**, and save.
    
    ![Preview the model card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_manager_model_card_link.png)
    
    On the Lighting record page, users can click **Learn about this model** to see the model card you configured.
    
    ![Preview the model card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_model_manager_model_card_learn.png)
    
    To learn more, see [Get Predictions on Lightning Pages](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_einstein_predictions_lightning.htm&release=264.0.0&type=5 "After a model is deployed, you can use it to display predictions and improvements for a standard or custom object on a Lightning Experience record page.").

#### See Also

- [Ethical AI in Einstein Discovery](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_ethical_ai.htm&release=264.0.0&type=5 "Einstein Discovery offers bias detection and model cards to help you practice ethical use of artificial intelligence (AI) in your business.")