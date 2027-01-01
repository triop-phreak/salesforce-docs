---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc33e73e7798f4904d6f148390570b254e0d314e244c2841efde33be6d164ef1
title: getSurveyFlowJson Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_presentation_function_getsurveyflowjson.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_getsurveyflowjson.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cce7a55abbafecc90f51ea67ea31e826d3aae78dbb88478221b07f3cfeb885a4
description: Searches for a survey and returns it in JSON format. Then, the presentation HTML can parse the survey and show it in the presentation player.
products:
  - Life Sciences
release: "264"
---
# getSurveyFlowJson Function

Searches for a survey and returns it in JSON format. Then, the presentation HTML can parse the survey and show it in the presentation player.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

When called, this function:

- Validates input parameters and returns an error if the survey’s developer name is missing.
- Loads the survey based on the developer name and the user’s access.
- Loads the saved response, if there’s a saved survey for the current presentation and visit. If no survey response is found, the function loads a new survey.
- Triggers the `"surveyflowjsonloaded"` event after the survey’s JSON data loads.
- Shows an error for invalid requests or missing survey data.

## Parameters

```
PresentationPlayer.getSurveyFlowJson(Object)
```

## Arguments

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d153664e108">Argument</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d153664e111">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Argument" class="slds-cell-wrap" style="vertical-align:top;" headers="d153664e108 "><code>Object</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d153664e111 ">
              <p>A JSON string in this
                format.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{"developerName":"name of the survey"}</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

## Usage

When survey data loads, this function triggers the `"surveyflowjsonloaded"` event automatically. To handle the response, register an event listener.

## Example

```
PresentationPlayer.registerEventListener("surveyflowjsonloaded", function(surveyJson
       ){ // Handle the survey JSON data
        console.log("Survey loaded:", surveyJson);
    });
    
    // Call the function
    PresentationPlayer.getSurveyFlowJson({"developerName": "test_survey"});
```