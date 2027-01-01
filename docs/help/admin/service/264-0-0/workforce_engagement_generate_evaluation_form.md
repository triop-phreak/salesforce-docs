---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2032d8f1673c1d46a5b82de9c6236230b38157827f41ce97ec5e834b911aba8
title: Generate Evaluation Form
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/workforce_engagement_generate_evaluation_form.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.workforce_engagement_generate_evaluation_form.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e7a1ba9c979f1c714a2f4f90345bb90fb569166daea6528938fb3a5b9d029d5
description: Use OmniStudio to package your active questions into a functional evaluation script.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Generate Evaluation Form

Use OmniStudio to package your active questions into a functional evaluation script.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.workforce_engagement_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the Salesforce user interfaces, editions, and add-ons that support Workforce Management and Quality Management">Supported Editions for Workforce Engagement Management</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69349e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69349e60 ">To build quality assessment scripts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69349e60 ">Quality Manager </td>

          </tr>
        </tbody>
      </table>

1. From the Service Console, go to **Assessment Questions** and click **Select Questions**.
2. In the assessment, enter Quality Management and add provide these details:
    
    - Name: A unique name
    - Language: English
    - Type: Enter a type such as Quality
    - Sub Type: Enter type such as Form
    
    For a given combination of Name, Type and Sub Type, only one evaluation form version must be active.
3. Select an assessment question category in the **Create Form** tab and drag the questions into the **OmniScript** tab.
4. Click **Add Steps** to structure the steps into logical sections to guide the analyst and use names for categories and steps.
5. To build the evaluation form, select **Build OmniScript**.
6. Preview the evaluation form.
7. Submit the changes and **Activate** the form.

You can create and manage any number of evaluation forms for different assessment needs.