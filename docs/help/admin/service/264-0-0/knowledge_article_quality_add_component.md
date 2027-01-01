---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d6756c291d0ff7e321bbf83cb5108580cc6e6a648ba0e62e9fe9dc5f49ca83e
title: Add the Knowledge Article Quality Component to a Lightning Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_article_quality_add_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_article_quality_add_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4985f3389abf6203129c94ac4c302a361ccc4bc546ca6e3829e4e19e50cd0031
description: If you use a custom Lightning Knowledge Record page, add the Knowledge Article Quality component to give Knowledge authors access to article quality analysis directly from the article record. If you use the default Lightning Knowledge Record page, the component is added automatically when you turn on Article Quality Analysis — skip this task.
products:
  - Service Cloud
release: "264"
---
# Add the Knowledge Article Quality Component to a Lightning Page

If you use a custom Lightning Knowledge Record page, add the Knowledge Article Quality component to give Knowledge authors access to article quality analysis directly from the article record. If you use the default Lightning Knowledge Record page, the component is added automatically when you turn on Article Quality Analysis — skip this task.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d155486e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d155486e58 ">To edit a Lightning page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d155486e58 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Before you begin, turn on Article Quality Analysis. See Turn On Article Quality.

1. From a Knowledge article record, click the gear icon and select **Edit Page**.
2. In the Lightning App Builder, go to the Components panel and search for **Knowledge Article Quality**.
3. Drag the **Knowledge Article Quality** component to where you want it to appear on the page.
4. Save and activate the page.

Your Knowledge authors can now analyze articles from the Article Analysis tab on the article record.

#### See Also

- [Analyze Knowledge Article Quality](https://help.salesforce.com/s/articleView?id=service.knowledge_article_quality_analyze.htm&release=264.0.0&type=5 "Article Quality Analysis evaluates your Knowledge articles and surfaces structural issues with the affected section and content, suggested corrections, and a priority rating. Run the analysis on a draft or published article, apply the corrections that fit your content, and re-analyze to verify.")