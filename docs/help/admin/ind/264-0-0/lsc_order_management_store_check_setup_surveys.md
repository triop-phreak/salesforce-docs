---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 130c3f728db5b744f1fc19cb6ba9e288637d1400ec7c27fead604f16105dc7c3
title: Set Up Surveys in Store Check
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_setup_surveys.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_setup_surveys.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8098ab3adf5bc8fe06642238214739837e4771866313a90b0df7d332f81a44e8
description: Help field reps capture structured responses using surveys for store check. The survey component is a common module shared across the Life Sciences Commercial mobile app. Any survey capability that works on visit also works in store check. Enable it here by creating one Assessment Task Definition record.
products:
  - Life Sciences
release: "264"
---
# Set Up Surveys in Store Check

Help field reps capture structured responses using surveys for store check. The survey component is a common module shared across the Life Sciences Commercial mobile app. Any survey capability that works on visit also works in store check. Enable it here by creating one Assessment Task Definition record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23932e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23932e66 ">To set up surveys in store check:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23932e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. Create a survey. See [Create a Survey to Collect Feedback](https://help.salesforce.com/s/articleView?id=ind.lsc_surveys_create_survey.htm&type=5&language=en_US). Make sure that the survey is:
    - An active with type Offline Mobile Survey.
    - Linked to a survey invitation.
    - Has a survey subject targeting a territory.
    - Has a survey engagement context with Context Type as Visit.
2. Add the survey to visits. Make sure that the survey appears in the Visit's Surveys tab. See [Distribute a Survey in Life Sciences Cloud](https://help.salesforce.com/s/articleView?id=ind.lsc_surveys_distribute_survey.htm&type=5&language=en_US)
3. Create an Assessment Task Definition record.
    
    Store Check requires an Assessment Task Definition record with Task Type as ConductInStoreSurveys.
    
    1. From App Launcher, find and select **Assessment Task Definition**.
    2. Click **New**.
    3. Enter a name.
        
        For example, Store Check Survey.
    4. Select Assessment Task Definition Type as **In-Store Survey**.
    5. Enter a description.
    6. Save your changes.
4. Add a tab for surveys to the Visit record page.
    1. From the App Launcher, find and select **Visits**.
    2. Open a record for which you want to create the Surveys tab.
    3. From the Setup menu, click **Edit Page**.
    4. Select the component on the canvas, and in the properties section, click **Add Tab**.
    5. Click **Details**.
    6. Select the Tab Label as **Custom**, and then click **Done**.
    7. Drag the **Surveys** component onto the new tab you created.
    8. Save your changes.
    9. Activate the record page, and save your changes.

Generate a metadata cache.