---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0dc520cdd525eff311c9da4502a89e40045b9e3d2e85e9d3bae519e2a7dad91a
title: Sample Management Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sample_management_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sample_management_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4c4bae2b5349aea6076fe95c90f23e9457648522d4703c009864fc83bd85754
description: Admins build the foundational framework by classifying products and configuring lifecycle stages, while Account Managers drive the execution from initiating requests and utilizing AI-driven extraction for custom specifications.
products:
  - Manufacturing
release: "264"
---
# Sample Management Workflow

Admins build the foundational framework by classifying products and configuring lifecycle stages, while Account Managers drive the execution from initiating requests and utilizing AI-driven extraction for custom specifications.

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

## Salesforce Admin Workflow

- Enable Sample Management and assign the required permissions. Recommends to use Salesforce Go to enable Sample Management and manage licenses/permissions easily. See [Set Up Sample Management By Using Salesforce Go](https://help.salesforce.com/s/articleView?id=ind.mfg_mfg_sample_management_setup_using_salesforce_go.htm&language=en_US).
- Create Sample Products: Create products with the specification type as Sample. See [Create Sample Products](https://help.salesforce.com/s/articleView?id=ind.mfg_mfg_sample_management_create_sample_products.htm&language=en_US).
- Configure Product Requirement Specifications (PRS) to create sample requests for custom products. It helps to capture custom requirements and enable version control for custom prototypes. See [Add Custom Product Requirements](https://help.salesforce.com/s/articleView?id=ind.mfg_mfg_sample_management_add_custom_product_requirements.htm&language=en_US).
- Define Category values. Admins must configure the Category dynamic enum values, which determine the type of custom requirement items to capture (for example, Functional, Packaging, or Compliance). These Category values also control which UI screen flows should appear in the Custom Product Requirement (PRS) flow. Without defining Category values, users cannot create custom specifications. See [Field Customization for Sample Management](https://help.salesforce.com/s/articleView?id=ind.mfg_mfg_sample_management_field_customizations.htm&language=en_US).
- (Optional) Set up Stage Management to create custom flows based on your business requirements, providing greater visibility and control over your business process stages and track progress easily. Once configured and enabled, a chevron bar appears on both Sample Request and Product Requirement Specification records to track progress through custom-defined business milestones. See [Stage Management](https://help.salesforce.com/s/articleView?id=ind.stage_management.htm&type=5&language=en_US).
- (Optional) Approvals: Use standard Salesforce Approval Processes. For example, an admin can configure an approval flow so that any Sample Request with a total value over $500 or marked as Hazardous is automatically routed to a Sales Operations Manager for review before fulfillment. See [Approvals](https://help.salesforce.com/s/articleView?id=platform.what_are_approvals.htm&type=5&language=en_US).

## Account Manager Workflow

- Create a sample request. You can also raise a sample request from an Opportunity, Lead, Sales Agreement, or Visit record. See [Create a Sample Request](https://help.salesforce.com/s/articleView?id=ind.mfg_mfg_sample_management_create_a_sample_request.htm&type=5&language=en_US).
- Add products to the sample request:
    - Add standard products from the catalog. You can select items directly from the filtered product catalog (which is automatically filtered to show only items with the Sample specification type). See [Add Sample Products](https://help.salesforce.com/s/articleView?id=ind.mfg_mfg_sample_management_add_sample_products.htm&language=en_US).
    - For non-catalog items, create a Product Requirement Specification (PRS). If Gen AI is enabled, you can upload customer documents and extract technical specs into structured fields quickly. See [Add Custom Product Requirements](https://help.salesforce.com/s/articleView?id=ind.mfg_mfg_sample_management_add_custom_product_requirements.htm&language=en_US).
- Monitor the request through its lifecycle stages (If stage management is enabled).
- Once delivered, capture feedback using the Additional Information field or attach evaluation documents to the Sample Request.