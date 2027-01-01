---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3598364c9a418365d3dcaf07d38700105404acf0cb6c9d38c0800bfd4c03765e
title: Add the Enterprise Knowledge Component to Your Lightning Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_ek_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_ek_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c67e23be0393c9f9b4550ed8e05cefd2401bc71b788682f40dcfac81d92e1bd9
description: The Enterprise Knowledge component offers a streamlined search, sourcing information from both Salesforce Knowledge and external harmonized content in Data 360.
products:
  - Service Cloud
release: "264"
---
# Add the Enterprise Knowledge Component to Your Lightning Record Page

The Enterprise Knowledge component offers a streamlined search, sourcing information from both Salesforce Knowledge and external harmonized content in Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56100e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56100e60 ">To set up and manage Enterprise Knowledge:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56100e60 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Allow View Knowledge</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56100e60 ">To view and search knowledge articles</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56100e60 ">Knowledge object - Read permission</td>

          </tr>
        </tbody>
      </table>

Before you add the Enterprise Knowledge component to a Lightning Record page, make sure you’ve configured the [Search Settings](https://help.salesforce.com/s/articleView?id=service.knowledge_ek_search_settings.htm&release=264.0.0&type=5 "To improve search results, make your Harmonized Data Model Objects (HDMOs) and Harmonized Unstructured Data Model Objects (HUDMOs) searchable. Then, customize the search query settings to define which fields and content from your data sources are relevant to your knowledge base and search results.").

1. From Setup, in the Quick Find box, enter Lightning App Builder, and then select **Lightning App Builder**.
2. Edit the Lightning Record page where you want to add the Enterprise Knowledge component.
3. In the Lightning App Builder, go to the Components tab, search for Enterprise Knowledge component (1). Then, drag the component to where you want it to appear on the page (2).
    
    ![The Lightning App Builder page highlighting the Enterprise Knowledge component and their placement on the record page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/knowledge/knowledge_ek_component.png)
4. Click the **Enterprise Knowledge** component.
5. In the Search Configuration Name field, find and select your search query configuration. Make sure that you select the search configuration of the Lightning Knowledge Component type.
    
    The search results in the Enterprise Knowledge component is based on the search query configuration you select.
6. Optionally, you can configure the component height and the results per page.
7. To show suggested articles relevant to the record as soon as the page loads, select **Show Article Suggestions on Page Load**. The suggested articles give Agentforce better context to generate an accurate answer for the open case. If you don't select it, reps still can get Agentforce Answers, but they need to ask a question first.
8. Save the page.
9. Activate the Lightning Record page, if applicable.