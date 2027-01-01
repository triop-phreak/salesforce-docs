---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10d9636be9b27c330f0e4d8ca99190c28bfcc6ad548d4dc807d73724a54451d6
title: Create a Decision Table for the Document Matrix Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/discovery_framework_create_a_decision_table_for_the_document_matrix_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.discovery_framework_create_a_decision_table_for_the_document_matrix_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98a187be91f9fe905bcc047f5831abe3c3195f149c956133506a4fb3c9f0b95a
description: After you’ve defined the document decision rules in a document decision requirement record, create a decision table to determine the outcome.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Decision Table for the Document Matrix Element

After you’ve defined the document decision rules in a document decision requirement record, create a decision table to determine the outcome.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3022e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3022e60 ">To create, edit, and activate a decision table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3022e60 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3022e60 ">To use decision tables in Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3022e60 ">Rule Engine Runtime</td>

          </tr>
        </tbody>
      </table>

Create a decision table and select the Document Decision Requirement object that contains the business rules as the source object. Select the input fields from the Document Decision Requirement object. Select one or more output fields that contain the values that are used to calculate outcomes.

1. From the App Launcher, find and select **Business Rules Engine**.
2. Click the app navigation menu, and then select **Lookup Tables**.
3. Click **New**.
4. Select **Decision Table**, and then click **Next**.
5. Enter the name of the decision table.
    
    The API name is auto-populated from the decision table name you enter.
6. For the Source Object, select **Document Decision Requirement**.
7. Click **Next**.
8. Select the fields to use as input fields and an operator for each field.
9. Select **DocumentReferenceObject** as an output field.
    
    DocumentReferenceObject is a required field for the Document Matrix element.
10. Select other output and input fields.
    
    You can select Context as an input field and HelpText as an output field, if necessary. The input field can be a required field or an optional field.
11. For fields that you don’t want the decision table to consider, select **Don’t Use**.
12. Click **Next**.
13. Select the input field condition.
14. Save your changes.
15. Activate the decision table.
    
    ![Edit Decision Table](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-discovery_framework-264-0-0-production-enus/2ff7e00b-b6f3-41b3-9871-d85677bb77fd/discovery_framework/images/discovery_framework_matrix_decision_table_create.png)