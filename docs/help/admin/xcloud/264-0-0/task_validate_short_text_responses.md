---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9859f6efb50bbaee7c157bd72ab4b06dcc8269ae5343d93c2ca4040c0e5c1c40
title: Validate Short-Text Responses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_validate_short_text_responses.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_validate_short_text_responses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb331870f683cedb503c51dbc51562ba37b44313f85791ab36c6156864935ba3
description: Validate responses to short-text questions to help ensure the quality of feedback you receive.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Validate Short-Text Responses

Validate responses to short-text questions to help ensure the quality of feedback you receive.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12399e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12399e73 ">To add validations for short-text responses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12399e73 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Permissions to create surveys</a>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

Add validation to short text questions to make sure that participants enter either a number or text that conforms to a custom validation formula, such as not allowing special characters in the response.

1. Create a survey or open an existing survey.
2. On a new or existing page, click **Add Question**, and then select **Short Text**.
3. Select the Response Validation Type that you want to apply to the question: No Validation (the default), Number, or Custom.
4. If you select Custom as the Response Validation Type, enter a Validation Formula.
    
    The Validation Formula for the Number Response Validation Type is automatically defined, populated, and can't be edited.
5. Save and activate the survey.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_example.png)

Example

Here are some examples of custom validations for a response.

- Validate the format of an email address
    
    ```
    REGEX({!Email_Address},“[a-zA-Z0-9._%+]+@[a-zA-Z0-9.]+.[a-zA-Z]{2,4}“)
    ```
- Validate the format of a ZIP code
    
    ```
    REGEX({!Zipcode},"\\d{5}(-\\d{4})?")
    ```