---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 029fda76eaa27071c585ce3bcd93283ebf05323d4a5acf634bd2fb94bcdb8a8e
title: Set Up Einstein Classification Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cc_service_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cc_service_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44944e15195748d2c3cfb32f90dbf9957be12793ac813e86892b81fd4a725c53
description: Choose closed cases for Einstein to analyze, and decide where and how case fields are predicted. Then, build your classification models and give service reps access to predictions.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Set Up Einstein Classification Apps

Choose closed cases for Einstein to analyze, and decide where and how case fields are predicted. Then, build your classification models and give service reps access to predictions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54615e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54615e58 ">To build and manage Einstein Case Classification and Einstein Case Wrap-Up:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54615e58 ">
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

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_tip.png)

Tip Check out this feature in Salesforce Go! Find a guided setup experience, explore more content, discover related features, and monitor feature usage. See [Discover and Set Up Features With Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&type=5&language=en_US).

Follow these steps to get started.

1. **[Enable Einstein Classification Apps](https://help.salesforce.com/s/articleView?id=service.cc_service_enable.htm&release=264.0.0&type=5)**  
    To get started, enable Einstein Classification Apps in Setup.
2. **[Configure Your Einstein Classification Model](https://help.salesforce.com/s/articleView?id=service.cc_service_new_model.htm&release=264.0.0&type=5)**  
    Specify which closed cases and fields Einstein learns from, and choose the fields that you want Einstein to predict.
3. **[Build Your Einstein Classification Model](https://help.salesforce.com/s/articleView?id=service.cc_service_build_model.htm&release=264.0.0&type=5)**  
    After you configure the predictive model, its status changes to Ready to Build. Check your Fields to Predict and build your model.
4. **[Automate Classification](https://help.salesforce.com/s/articleView?id=service.cc_automate_classification.htm&release=264.0.0&type=5)**  
    Streamline service with automation. Set a confidence threshold to select and save Einstein’s field predictions on your case, and run assignment rules.
5. **[Case Classification for Flows](https://help.salesforce.com/s/articleView?id=service.cc_service_flows.htm&release=264.0.0&type=5)**  
    Help service reps deliver efficient and productive service experiences by adding classification to your flows. In addition to recommendations made on case creation, use a flow to get Einstein field predictions after a case is updated with new details to the Subject or Description. Or use flows to set custom confidence threshholds for Einstein to populate the case with predicted values.
6. **[Give Service Reps Access to Einstein Classification Apps](https://help.salesforce.com/s/articleView?id=service.cc_service_enable_perm.htm&release=264.0.0&type=5)**  
    To let service reps view and act on Einstein’s field predictions, assign them the right user permission sets.
7. **[Add Einstein Classification Apps to the Service Console](https://help.salesforce.com/s/articleView?id=service.cc_service_lex_setup.htm&release=264.0.0&type=5)**  
    To show Einstein’s predictions to service reps, add the Einstein Field Recommendations component to the Lightning Service Console.
8. **[Activate Your Einstein Classification Model](https://help.salesforce.com/s/articleView?id=service.cc_service_activate.htm&release=264.0.0&type=5)**  
    When you’re ready to let Einstein start making predictions, activate your model.