---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfdd15debbabd1f1e6f59aa1b6f526acc7cb44ebdcacbe1c65d357faf9ac9ee1
title: Add Custom Product Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sample_management_add_custom_product_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sample_management_add_custom_product_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78a4de89eb21cd2b2ffcea2736b451d053987dc2f7c61060bf3601cbcb32ddd6
description: Manufacturers often receive requests for modified formulations or prototypes that do not exist in the current catalog. Use the Product Requirement Specification (PRS) workflow to capture technical needs for these non-standard products. The PRS allows you to define functional, compliance, and packaging requirements while maintaining version control over the evaluation process.
products:
  - Manufacturing
release: "264"
---
# Add Custom Product Requirements

Manufacturers often receive requests for modified formulations or prototypes that do not exist in the current catalog. Use the Product Requirement Specification (PRS) workflow to capture technical needs for these non-standard products. The PRS allows you to define functional, compliance, and packaging requirements while maintaining version control over the evaluation process.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d120841e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120841e69 ">To create custom product requirements:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120841e69 ">Manufacturing Sample Management User</td>

          </tr>
        </tbody>
      </table>

1. Open the Sample Request record and navigate to the Related tab.
2. In the Sample Request Item related list, click **Request Custom Product**.
    
    ![Request Custom Product](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_request_custom_products.jpg)
3. Enter the initial custom product requirement details.
4. (Optional) Upload a requirements document (PDF).
5. Extract or enter requirement specifications:
    1. Automated Extraction: If Manufacturing Generative AI is enabled, click Get Requirement Specifications. Einstein AI will automatically extract data from your file to populate the following screens. See [Use AI-Powered Document Reader](https://help.salesforce.com/s/articleView?id=ind.mfg_sample_management_ai_powered_document_reader.htm&type=5&language=en_US).
    2. Manual Entry: Click Next to navigate through dynamic screens (e.g., Functional, Compliance, and Packaging) to define specifications manually.
        
        The specific screens displayed (such as Functional or Compliance) are determined by the categories defined by your administrator.
6. Click **Next** to review the extracted or manually entered details.
7. Click **Finish**. The system creates a new Product Requirement Specification (PRS) record.
    
    ![Product Requirement Specification for Custom Sample](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_product_requirement_specification.jpg)

The Product Requirement Specification record also supports Stage Management. You can track the progress of the request, view the current stage, and customize the stages based on your business requirements.

For example, to track a specific product requirement specification as a separate R&D project, use stage management to create a new stage, "R&D Phase". This provides the sales team with real-time visibility into technical milestones and production status (even if the manufacturing data resides in an external ERP) all without leaving the Salesforce interface.

- **[Create Versions for Custom Product Requirements](https://help.salesforce.com/s/articleView?id=ind.mfg_sample_management_create_sample_request_versions.htm&release=264.0.0&type=5)**  
    You can maintain multiple versions of a requirement. All iterations are visible in the Product Requirement Specification Versions related list.
- **[Use AI Powered Document Reader](https://help.salesforce.com/s/articleView?id=ind.mfg_sample_management_ai_powered_document_reader.htm&release=264.0.0&type=5)**  
    Sample Management includes an AI-driven document reader that uses prompt-based extraction to convert unstructured customer requirement documents into structured Product Requirement Specification (PRS) data. Generative AI-enabled fields powered by prompt templates can help users complete their work faster. With a click of a button, users can quickly populate the data from the uploaded document.
- **[Customize Extraction Prompt Template](https://help.salesforce.com/s/articleView?id=ind.mfg_sample_management_customize_extraction_prompt.htm&release=264.0.0&type=5)**  
    Organizations can customize the default prompt to align with their industry terminology, compliance standards, or internal specification formats.