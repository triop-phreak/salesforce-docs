---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 245efa91768d8737e16295677c611bd96330e4b32f6275a0958eefc0dec73f64
title: Add a Document Matrix Element to an Assessment Form
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/discovery_framework_add_a_document_matrix_element_to_an_assessment_form_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.discovery_framework_add_a_document_matrix_element_to_an_assessment_form_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bca46572e2caf1411ca94aad8dcd7952b9b0469b5ea1b0bd8a39918857697839
description: The Document Matrix element for Discovery Framework–based Omniscripts uses a decision table to determine which documents a respondent must upload when submitting an assessment. For each required document, a File input element is automatically added to the assessment form layout at runtime.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add a Document Matrix Element to an Assessment Form

The Document Matrix element for Discovery Framework–based Omniscripts uses a decision table to determine which documents a respondent must upload when submitting an assessment. For each required document, a File input element is automatically added to the assessment form layout at runtime.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5811e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5811e60 ">To edit Discovery Framework Omniscripts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5811e60 "><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View
                permissions information</a>.</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-discovery_framework-264-0-0-production-enus/2ff7e00b-b6f3-41b3-9871-d85677bb77fd/images/icon_note.png)

Note The Document Matrix element works only with Omniscripts of the Discovery Framework type.

1. From the Omnistudio Designer Build panel, under Inputs, drag the **Document Matrix** element onto the canvas.
    
    Add the Document Matrix element as a separate step, after the questions that determine which documents respondents must upload.
2. To configure the Document Matrix element, click the **Document Matrix** element on the canvas to open the Properties panel.
3. Provide a name for the element.
4. From the **Select Decision Table** list, select the decision table that you want to use to dynamically determine which documents the respondents must upload.
5. Map the output of an Omniscript element to the decision table input.
    
    When defining the mappings, use the developer names for the Omniscript elements.
6. Save your changes.

![Configure Document Matrix Element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-discovery_framework-264-0-0-production-enus/2ff7e00b-b6f3-41b3-9871-d85677bb77fd/discovery_framework/images/discovery_framework_documentmatrix_element.png)

File input elements are automatically added to the assessment based on the decision table outcome. The documents that the respondents then upload are saved as document checklist items and attached to the assessment record.