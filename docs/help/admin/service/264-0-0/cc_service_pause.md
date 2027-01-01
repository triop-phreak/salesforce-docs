---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f43b5ef336041625e3efc02a5128c697b57ba928610fc90413fe26be4e5c4e52
title: Update Your Einstein Classification Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cc_service_pause.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cc_service_pause.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e88d69ded2a6447f2f8a5d25e6664f53610c2ef08a21db3758ae708f31d95c8e
description: Update an active Einstein classification model to add or remove fields, change which cases it applies to, or adjust field prediction settings.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Update Your Einstein Classification Model

Update an active Einstein classification model to add or remove fields, change which cases it applies to, or adjust field prediction settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110703e58">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110703e58 ">To build and manage Einstein Case Classification and Einstein Case Wrap-Up:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110703e58 ">
            <p>View Setup</p>
            <p>AND</p>
            <p>Customize Application</p>
            <p>AND</p>
            <p>Manage Profiles and Permission Sets</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Edit on cases OR Modify All Data</p>
          </td>

        </tr>
      </tbody>
    </table>

![Model details page with the setup tab, pause button and action menu highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/case_classification/cc_update_model.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:66.66666666666666%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d110703e120">to...</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d110703e123">Follow these steps</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="to..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110703e120 ">Pause and reactivate predictions.</td>

          <td data-label="Follow these steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d110703e123 ">
            <ol>
              <li>Select <strong class="uicontrol">Pause</strong> (1).When a model is paused, service reps
                don’t see its predictions on cases in the console. </li>

              <li>To resume predictions, Select <strong class="uicontrol">Activate</strong>. </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="to..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110703e120 ">Turn on predictions for a new field.</td>

          <td data-label="Follow these steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d110703e123 ">
            <ol>
              <li>Select <strong class="uicontrol">Pause</strong> (1).</li>

              <li>Under Configure Data, select <strong class="uicontrol">Edit</strong>.</li>

              <li>Go through the steps. When you reach the step to add fields, select any that you
                want to add.</li>

              <li>Select <strong class="uicontrol">Next</strong> and then <strong class="uicontrol">Finish</strong>.
                Rebuild and reactivate the model to show predictions on the fields you added.</li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="to..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110703e120 ">Turn off predictions for a field.</td>

          <td data-label="Follow these steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d110703e123 ">
            <ol>
              <li>In the field’s action menu, select <strong class="uicontrol">Remove</strong> (2).</li>

              <li>Rebuild and reactivate the model. If it’s part of another active model, your
                service reps still see predictions on the field that you removed.</li>

            </ol>
            <p style="margin-bottom:0;">If a model has only one field, removing the field deletes the model. If a model has
              multiple fields, removing one deactivates the model. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="to..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110703e120 ">Change a field’s prediction settings.</td>

          <td data-label="Follow these steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d110703e123 ">
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=service.cc_service_populate.htm&amp;release=264.0.0&amp;type=5" title="After your Einstein classification model is built, it’s time to decide how much prediction automation you’re comfortable with. For Case Classification and Case Wrap-Up, Einstein recommends the top three field values for each field in your model, or you can have Einstein select the best value. For Einstein Case Classification, Einstein can also save the best value automatically.">Configure Automated Field Predictions</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="to..." class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d110703e120 ">Change which cases receive predictions or which cases Einstein learns
            from.</td>

          <td data-label="Follow these steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d110703e123 ">
            <p>Einstein makes predictions only on cases that match your model’s segment
              criteria. If you don’t define a segment, Einstein makes predictions on all new cases.
              Defining example cases doesn’t affect which cases get predictions.</p>
            <ol>
              <li>Select <strong class="uicontrol">Pause</strong> (1).</li>
              <li>Under Configure Data, select <strong class="uicontrol">Edit</strong>.</li>
              <li>To show predictions on all new cases, select <strong class="uicontrol">Yes, use all case
                  data</strong>. To show predictions on only some cases, select <strong class="uicontrol">No,
                  focus on a segment (advanced option)</strong>, and then enter your filter
                criteria. Your segment criteria also limits which cases Einstein learns from.</li>
              <li>Go through the remaining steps, and then rebuild and reactivate the model. When the model is
                active again, service reps see predictions only on the cases that match your
                filter criteria.</li>
            </ol>
          </td>

        </tr>
      </tbody>
    </table>