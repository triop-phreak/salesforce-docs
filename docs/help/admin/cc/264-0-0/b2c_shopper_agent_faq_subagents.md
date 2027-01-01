---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2df90f315c6df86eb6cca94d8d71446fee5f0735671d805a52f131892a5a015c
title: FAQ Subagents for the B2C Shopper Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_shopper_agent_faq_subagents.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_faq_subagents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b66f77ad5b73bf3c64b3c9ad6c09d06564e449cc3808ae89a56fd576b7369f0
description: Set up an FAQ subagent so that the B2C Shopper Agent can answer shoppers’ questions other than product details. The FAQs can provide information such as product care, shipping, returns, and store policies.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# FAQ Subagents for the B2C Shopper Agent

Set up an FAQ subagent so that the B2C Shopper Agent can answer shoppers’ questions other than product details. The FAQs can provide information such as product care, shipping, returns, and store policies.

Choose which subagent to set up based on the type of content and where it’s stored.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91144e37">Source Files</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91144e40">Subagent</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Source Files" class="slds-cell-wrap" style="vertical-align:top;" headers="d91144e37 ">
            <p>PDFs, HTML, or text files</p>
            <p style="margin-bottom:0;">Excludes Knowledge articles and image files</p>
          </td>

          <td data-label="Subagent" class="slds-cell-wrap" style="vertical-align:top;" headers="d91144e40 ">B2C Commerce Retriever FAQ Subagent</td>

        </tr>
        <tr class="">
          <td data-label="Source Files" class="slds-cell-wrap" style="vertical-align:top;" headers="d91144e37 ">Salesforce Knowledge articles</td>

          <td data-label="Subagent" class="slds-cell-wrap" style="vertical-align:top;" headers="d91144e40 ">Site FAQ Subagent for Knowledge Articles</td>

        </tr>
      </tbody>
    </table>

You don’t need to set up an FAQ subagent for product details. The Product Expert subagent, which is available by default with the B2C Shopper Agent, handles product-related questions such as product descriptions, details, and product comparisons.

- **[Set Up the B2C Commerce Retriever FAQ Subagent](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_retriever_faq_subagent.htm&release=264.0.0&type=5)**  
    If you store information in text documents, such as PDFs, HTML, or text files, the B2C Shopper Agent answers questions by using the B2C Commerce Retriever FAQ Subagent. The Retriever doesn’t support Microsoft Word and Google Doc files, but you can export those documents as PDFs.
- **[Set Up the Site FAQ Subagent for Knowledge Articles](https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_site_faq_knowledge_subagent.htm&release=264.0.0&type=5)**  
    To use Knowledge articles that cover store policies, use the Site FAQ subagent. Otherwise, use the B2C Commerce Retriever FAQ Subagent.