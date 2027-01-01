---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c853371b5df6be95c52ea49b3d673123a03bfcac2bf36283c4a24cb8ef050b55
title: Search for Disclosure Guidance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_search_for_disclosure_guidance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_search_for_disclosure_guidance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68b65385cc347121a6b0e4a48d4f50e7b5dc83273e2f7143c47d7565cce2100c
description: A disclosure question can have multiple related questions and the guidance provided with the question from the disclosure authority describes the expected response for each of them. You can view the guidance associated with the question by drilling down on the question from the add-in. Rich text is supported for guidance text.
products:
  - Net Zero
release: "264"
---
# Search for Disclosure Guidance

A disclosure question can have multiple related questions and the guidance provided with the question from the disclosure authority describes the expected response for each of them. You can view the guidance associated with the question by drilling down on the question from the add-in. Rich text is supported for guidance text.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the <span>Net Zero Cloud</span> Growth license. To edit Word documents, you need a Microsoft 365 license. To edit Google documents, you need a Google account</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">

            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d44207e75">User Permissions Needed</th>

          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44207e75 ">To generate disclosure and compliance reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44207e75 ">Disclosure and Compliance Hub User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44207e75 ">To generate disclosure reports by using the Salesforce Disclosure and
              Compliance Hub for Microsoft 365 Word add-in:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44207e75 ">Disclosure and Compliance Hub plugin for Microsoft 365</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44207e75 "> To generate disclosure reports by using the Salesforce Disclosure and
              Compliance Hub Connector add-on for Google Docs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44207e75 ">Disclosure and Compliance Hub plugin for Google Docs</td>

          </tr>
        </tbody>
      </table>

Ensure that you added guidance for the active assessment question version. See [Create Disclosure Questions and Guidance](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_design_document_templates_microsoft_365_word.htm&release=264.0.0&type=5 "Use Discovery Framework to create, import, and export disclosure questions. Then, use the questions to generate a document template in Microsoft 365 Word. Use the guidance from an active assessment question version when you check for the guidance in the disclosure document.").

1. From the App Launcher, find and select **Disclosure and Compliance Hub**.
2. From the Disclosures and Compliance Hub menu, select **Disclosures and Compliance Hub**.
3. In the In Progress section, for a disclosure, click **Launch External Document**.
    
    ![The In Progress section in Disclosures and Compliance Hub](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_disclosure_compliance_hub.png)
4. On the document Home tab, select **Salesforce Disclosure and Compliance Hub for Microsoft 365 Word** or the **Disclosure and Compliance Hub Connector** for Google Docs.
5. Select a question and from the actions menu, click **View Guidance**.
    
    ![Disclosure guidance](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/net_zero_user/images/nzc_disclosure_guidance.png)