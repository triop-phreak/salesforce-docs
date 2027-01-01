---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27af3d9fdde72ac14b59c7abb274c17b5c3ec06a838b4aadea7bc3359633a3bd
title: Analyze Knowledge Article Quality
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_article_quality_analyze.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_article_quality_analyze.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e90bc49a1276aaaef18fe9021f15c47b6dc6ccc34cf087a7785a006e7451805
description: Article Quality Analysis evaluates your Knowledge articles and surfaces structural issues with the affected section and content, suggested corrections, and a priority rating. Run the analysis on a draft or published article, apply the corrections that fit your content, and re-analyze to verify.
products:
  - Service Cloud
release: "264"
---
# Analyze Knowledge Article Quality

Article Quality Analysis evaluates your Knowledge articles and surfaces structural issues with the affected section and content, suggested corrections, and a priority rating. Run the analysis on a draft or published article, apply the corrections that fit your content, and re-analyze to verify.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d189341e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d189341e58 ">To analyze a knowledge article:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d189341e58 ">Knowledge User license AND Manage Salesforce Knowledge AND Execute Prompt
              Templates AND Read permission on the article</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d189341e58 ">To edit articles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d189341e58 ">Edit permission on the article</td>

          </tr>
        </tbody>
      </table>

1. Open the knowledge article version that you want to analyze.
2. Go to the **Article Analysis** tab.
3. In the Article Quality section, click **Analyze Article Quality**.
    
    ![The article record page showing the Analyze Article Quality button on the Article Quality tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/knowledge/article_quality_analyze.png)
    
    Wait for the analysis to finish. Processing can take up to a minute.
4. Review the analysis summary. In the Quality Issues table, check each issue's related section, affected content, suggested correction, and priority.
    
    ![The article record page showing the article quality analysis results on the Article Quality tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/knowledge/article_quality_analysis_results.png)
5. Edit the article and apply the corrections relevant to your content.
6. Save the article.
7. To analyze the article quality again after revising the article, click **Analyze Again**.
8. Review the analysis results and address any remaining issues.