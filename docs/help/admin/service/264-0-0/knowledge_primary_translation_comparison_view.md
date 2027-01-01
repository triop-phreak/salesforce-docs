---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4337d3c771555d4670d952584cfe25f70ef85406e839da23eaf05426b4e2fb38
title: Set Up Primary Article and Translation Side-By-Side View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_primary_translation_comparison_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_primary_translation_comparison_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d37217588b63225adbc8a8f98f82e881ab325ef3729897ef3d8e76e9e4fb2b3a
description: Look at a translated article and do a side-by-side comparison with the primary language version of the article. Admins can add a primary article component to the page layout so authors can view the primary language version beside the translated article.
products:
  - Service Cloud
release: "264"
---
# Set Up Primary Article and Translation Side-By-Side View

Look at a translated article and do a side-by-side comparison with the primary language version of the article. Admins can add a primary article component to the page layout so authors can view the primary language version beside the translated article.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)

Important Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19431e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19431e62 ">To set up:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19431e62 ">Manage Salesforce Knowledge AND Manage Articles</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19431e62 ">To view articles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19431e62 ">Allow View Knowledge </td>

          </tr>
        </tbody>
      </table>

To set up Primary Version and Translated Article viewing:

1. From Setup, select the **Object Manager** tab.
2. From the Object Manager, select the **Knowledge** object. Then select the **Lightning Record Page**.
3. Click **Edit**, which takes you to the **Lightning App Builder**.
4. Create a Translations tab in the right column and name it, Translations.
5. Drag the **Translation Primary Article** component onto the new Translations page.
6. Set component visibility filters, as needed. For example, if you set the filter to Is Primary Language Equal False, then the primary article component doesn’t show up. When you are on the primary language record (and you are not viewing the same version of the article in both columns).
    
    ![Set the component visibility filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/knowledge/214_knowledge_trans_compare_1.png)
7. Save and activate the page.