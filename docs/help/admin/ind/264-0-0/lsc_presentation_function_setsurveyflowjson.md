---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b400b03dd01506ab07305f0e0d70b798ee5d418cf5bc3a15a9fcefb910edeec
title: setSurveyFlowJson Function
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_presentation_function_setsurveyflowjson.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_presentation_function_setsurveyflowjson.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1ef0aa642afbb666dd637f0b151d83c5e8ba8b18549a9c637109440a7e7bad7
description: Saves survey results to the database for the current presentation and visit when a field user saves or submits the related visit.
products:
  - Life Sciences
release: "264"
---
# setSurveyFlowJson Function

Saves survey results to the database for the current presentation and visit when a field user saves or submits the related visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

When called, this function:

- Validates that the response object contains a `fullName` property, or returns an error for invalid response data.
- Processes the stored survey data, and saves it to the database when a field user saves or submits the related visit.
- Creates related survey records.

The `surveyflowjsonpassedtovisit` event is triggered when the user selects the Visit button to return to the visit page, not when a user finishes the survey response.

## Syntax

```
PresentationPlayer.setSurveyFlowJson(Object, state)
```

## Parameters

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249608e111">Argument</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d249608e114">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Argument" class="slds-cell-wrap" style="vertical-align:top;" headers="d249608e111 "><code>Object</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d249608e114 ">Required. A survey response JSON object that includes the <code>fullName</code>,
              which is the full developer name of the survey, and other survey response data and
              answers.</td>

          </tr>
          <tr class="">
            <td data-label="Argument" class="slds-cell-wrap" style="vertical-align:top;" headers="d249608e111 "><code>state</code></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d249608e114 ">
              <p>Optional. The submission state of the survey response. Supported values are: </p>
              <ul>
                <li><code>save</code></li>

                <li><code>submit</code></li>

              </ul>
              <p style="margin-bottom:0;">The default value is <code>save</code>.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Usage

Calling the function with the `save` state creates these survey records.

- A survey invitation record for the responded survey.
- A survey subject record.
    - The subject ID is set to the current context, such as the visit ID.
    - The parent ID is set to the new survey invitation record's ID.
- A survey engagement context record.
    - The context type is set to Presentation.
    - The context value is set to the presentation ID.
    - The survey invitation ID is set to the new survey invitation record's ID.
- A survey response offline record.
    - The response is set to the survey response JSON data.
    - The survey invitation ID is set to the new survey invitation record's ID.

Calling the function with the `submit` state creates these survey records.

- All of the records that are created by the `save` state.
- Survey question response records for each question response.