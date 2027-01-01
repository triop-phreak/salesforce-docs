---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27fc914391d1fe0c071923d7559f66258068f90d96c8a0743634ddc1f7630898
title: Set Up Predictive Risk Scoring for Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sla_predictive_risk_scoring_for_cases.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sla_predictive_risk_scoring_for_cases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50b04e20e08297d663465a636d17cdad39b6b81cbea1a136f56ab83aca5667be
description: Minimize SLA breaches by using machine learning to predict which cases are likely to breach their SLAs. View real-time risk scores and key contributing factors directly on the case record to take action before a violation occurs. The SLA Breach Prediction feature uses machine learning to analyze case data, such as priority, status, and history to forecast the likelihood of a case missing its SLA deadline. It provides a real-time risk score and identifies the top three factors influencing that score, allowing teams to proactively manage cases.
products:
  - Service Cloud
release: "264"
---
# Set Up Predictive Risk Scoring for Cases

Minimize SLA breaches by using machine learning to predict which cases are likely to breach their SLAs. View real-time risk scores and key contributing factors directly on the case record to take action before a violation occurs. The SLA Breach Prediction feature uses machine learning to analyze case data, such as priority, status, and history to forecast the likelihood of a case missing its SLA deadline. It provides a real-time risk score and identifies the top three factors influencing that score, allowing teams to proactively manage cases.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77513e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77513e59 ">To enable AI Accelerator, use case setting, and entitlements:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77513e59 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note To use this template, you need a minimum of 400 case milestone records in your org and these data model objects in Data Cloud: Case, CaseMilestone, Task, LinkedKnowledgeArticle, CaseMilestoneType. Also, make sure the data model objects are mapped to data lake objects.

1. From Setup, in the Quick Find box, enter Templates, and then select **Templates** under Apps.
2. For the Case SLA Breach Prediction template, select **Create App** from the dropdown.
3. Select the data space where you want your app to be available, and then click **Next**.
4. Specify the number of days of data to use for training the model, and then click **Next**.
5. On the Select Features page, review and choose the features to include in the model training.
6. Click **Next**.
7. On the Enter App Details page, enter the app name, description, and log level, and then click **Create**.
8. On the Apps Hub page, go to the Monitor tab and click **Case SLA Breach Prediction** to track the progress of your app installation. After the installation is complete, the app creates training and scoring data model objects.
9. After all the tasks are complete, in the quick find box, enter AI Accelerator, and then select **AI Accelerator**.
10. On the AI accelerator page, click **New Use Case**.
11. Enter a use case name, then click **Save**.
12. Select **Edit** for your use case to configure it.
13. Under Use Case Model, click **Add Model**.
14. In the New Use Case Model window:
    1. Select the prediction platform.
    2. Enter the use case model name.
    3. Under Predictions, select **Already generated**.
    4. Set the Data Space as default.
    5. Set the Score Field to the scoring data model object. Set the field name as Predicted Target.
    6. Set the Reference Record Field to Case. Set the reference target as Case Id.
    7. Set the Source Join Field as Case Id.
    8. Set the Reference Record Join Field as Case Id.
    9. Configure the Prediction Label Template based on what text you want to show on the interface. For example, set it to “The predicted score is %%SCORE%% .
    10. Save the AI Accelerator use case.
15. From the App Launcher, select **Cases**.
16. Open the case for which you want to see the risk score.
17. From Settings, click **Edit Page**.
18. In Lightning App Builder, from the components list, drag the AI Accelerator Card to your page.
19. Add the title and use case definition for the component.
20. Save and activate the component.