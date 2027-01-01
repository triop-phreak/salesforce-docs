---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ff1480f4621aeea27ceb507a3312318213b71aa84a9f8ef802c0d2e6139a4b3
title: Set Up Bulk Contract Extraction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_bulk_extra_prepare.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_bulk_extra_prepare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b27471172a76fed899a7d1638ba0002efec9bf2186cabd6c5e29cc1003fdea9
description: Bulk contract extraction uses Einstein Generative AI, Document AI, and Data Cloud.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Set Up Bulk Contract Extraction

Bulk contract extraction uses Einstein Generative AI, Document AI, and Data Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17771e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17771e72 ">To connect an external repository for bulk extraction:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17771e72 ">
              <p>CLM Admin User</p>
              <p>AND</p>
              <p>Contracts AI User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud
                Architect</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin: Provision Data Cloud in your org.

1. Enable Einstein Generative AI.
    1. From Setup, in the Quick Find box, enter Einstein Setup, and then select **Einstein Setup**.
        
        If you can’t find Einstein Setup, make sure that your org meets the prerequisites for the generative AI features that you plan to use. For more information, contact your Salesforce account executive.
    2. Turn on Einstein.
2. Enable Contract Extraction.
    1. From Setup, in the Quick Find box, enter Contracts AI, and then select **Contract Extraction**.
    2. Turn on Contract Document Extraction.
        
        The Document Extraction by Using Document AI option becomes available.
    3. Turn on Document Extraction by Using Document AI.
        
        The Bulk Extraction Configuration section becomes available.
3. Create and test a contract extraction template. See [Configure Fields for Extraction with Contracts AI](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_fields_for_extraction_with_contracts_ai.htm&type=5&language=en_US).

After you set up bulk extraction, connect an external repository to Data Cloud.