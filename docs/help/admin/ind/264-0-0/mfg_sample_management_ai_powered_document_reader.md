---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2420b4697bb60c840fb58062099812356245e8accb79e6b5514eec8582d44afa
title: Use AI Powered Document Reader
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sample_management_ai_powered_document_reader.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sample_management_ai_powered_document_reader.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6f38b5c7b88f4c2711b747f0ad8b0ccc8dac05641ece8179fa5818485016bc7
description: Sample Management includes an AI-driven document reader that uses prompt-based extraction to convert unstructured customer requirement documents into structured Product Requirement Specification (PRS) data. Generative AI-enabled fields powered by prompt templates can help users complete their work faster. With a click of a button, users can quickly populate the data from the uploaded document.
products:
  - Manufacturing
release: "264"
---
# Use AI Powered Document Reader

Sample Management includes an AI-driven document reader that uses prompt-based extraction to convert unstructured customer requirement documents into structured Product Requirement Specification (PRS) data. Generative AI-enabled fields powered by prompt templates can help users complete their work faster. With a click of a button, users can quickly populate the data from the uploaded document.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions</p>
            </td>

          </tr>
        </tbody>
      </table>

This capability enables sales and technical teams to upload requirement documents (PDF) and automatically extract key technical specifications into structured Salesforce fields, eliminating manual data entry and reducing errors.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note For each request, you can upload only one file. The file must be in PDF format and cannot exceed 15 MB.

Ensure that Manufacturing Generative AI is enabled and the user has the permissions ExecutePromptTemplate and ManagePromptTemplate.

1. The user uploads a requirement document while creating a Product Requirement Specification (PRS).
2. Click **Get Requirement Specifications**.
    
    The system invokes a predefined prompt template (Product Requirement Specification Data Extraction) available in the org.
3. The prompt instructs Einstein to read the uploaded document, identify requirement categories (such as Functional, Packaging, Compliance), and extract structured values mapped to PRS fields.
4. The extracted values are automatically populated into the corresponding dynamic requirement screens.

If Generative AI is not enabled, users can manually enter specifications.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note The data extraction uses a default out-of-the-box prompt template available in the org. Admins can view and manage this prompt by navigating to Prompt Builder in Setup, searching for the **Product Requirement Specification Data Extraction** default template, and opening it to view the specific details.

The default prompt is designed specifically for manufacturing requirement documents, maps extracted content to structured PRS categories, and works dynamically based on the Category values configured by the admin.