---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4955678faacd55d61a41f56244b930f5b81f4267fa774eeb00fa4e35308cc79
title: Manage Samples
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sample_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sample_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a033cfc25111a6fd57753d293c52d2abca7bb2154f471f105a8991e91582b31
description: Sample Management provides a centralized framework to automate the end-to-end lifecycle of product sampling, from the initial customer request to final evaluation. For manufacturers, providing samples is often the decisive step in winning B2B business, however, traditional reliance on Excel sheets and emails often leads to lost inventory, disconnected teams, and zero visibility into ROI. Sample Management helps you solve these challenges by integrating the physical sample directly into the digital sales process.
products:
  - Manufacturing
release: "264"
---
# Manage Samples

Sample Management provides a centralized framework to automate the end-to-end lifecycle of product sampling, from the initial customer request to final evaluation. For manufacturers, providing samples is often the decisive step in winning B2B business, however, traditional reliance on Excel sheets and emails often leads to lost inventory, disconnected teams, and zero visibility into ROI. Sample Management helps you solve these challenges by integrating the physical sample directly into the digital sales process.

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

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note External users, such as partners and distributors, can access Sample Management in Manufacturing Experience Cloud sites.

Sample Management provides end-to-end visibility throughout the sample lifecycle with the following capabilities:

- Centralizes sample requests to provide full visibility into status, product selections, and approvals.
- Manages requests for both standard catalog products and complex, custom requirements.
- Initiates sample requests directly from Opportunities, Leads, Visits, or Sales Agreements, ensuring every evaluation unit is tied to a potential deal to eliminate losses from untracked inventory.
- Maintains a clear distinction between commercial inventory and evaluation units, ensuring pricing integrity while providing real-time visibility into fulfillment to prevent losses in transit.
- Captures complex customer needs for non-standard offerings through Product Requirement Specifications (PRS), utilizing versioning to track iterations of new or customized products that do not yet exist in the catalog.
- Streamlines approvals for high-value or hazardous items and connects Sales, Operations, and R&D within a single source of truth.

By linking physical samples to commercial opportunities, organizations can finally move away from fragmented manual tracking to accurately measure conversion rates, follow up with customers at the perfect moment, and prove the true business impact of their sampling program.

- **[Sample Management Workflow](https://help.salesforce.com/s/articleView?id=ind.mfg_sample_management_workflow.htm&release=264.0.0&type=5)**  
    Admins build the foundational framework by classifying products and configuring lifecycle stages, while Account Managers drive the execution from initiating requests and utilizing AI-driven extraction for custom specifications.
- **[Set Up Sample Management](https://help.salesforce.com/s/articleView?id=ind.mfg_sample_management_setup.htm&release=264.0.0&type=5)**  
    To get started with Sample Management, admin needs to enable the feature, ensure users have the necessary access, and create products that are classified as samples. Use Salesforce Go for a streamlined setup experience. This guided flow walks you through the entire process, including enabling the feature and managing the required licenses and permission sets in one place.
- **[Create and Manage Sample Requests](https://help.salesforce.com/s/articleView?id=ind.mfg_sample_management_create_sample_requests.htm&release=264.0.0&type=5)**  
    Streamline the sampling process by creating sample requests with all required sample details. You can initiate a request directly from the Sample Requests page or from an Opportunity, Lead, or Visit record. When created from an existing record, relevant account and stakeholder details are automatically associated, ensuring data consistency and reducing manual data entry for shipping and contact information.
- **[Considerations and Limitations](https://help.salesforce.com/s/articleView?id=ind.mfg_sample_management_considerations_and_limitations.htm&release=264.0.0&type=5)**  
    Review these considerations and system behaviors before implementing or using Sample Management.