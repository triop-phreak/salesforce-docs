---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5fa312d9f3fe72e5d3ad003d1e0109830ff50c1afd9602cbd0d617e6d7d4a9b
title: Turn On Article Quality
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_article_quality_turn_on.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_article_quality_turn_on.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d1423af9865ff9070dd1677730d529f48723debbb19bce3c52e8473ff19272d
description: Turn on Article Quality Analysis to check the quality of your Knowledge articles. Then Knowledge authors can analyze articles, identify structural issues, and get suggestions to improve them.
products:
  - Service Cloud
release: "264"
---
# Turn On Article Quality

Turn on Article Quality Analysis to check the quality of your Knowledge articles. Then Knowledge authors can analyze articles, identify structural issues, and get suggestions to improve them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34508e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34508e56 ">To access AI Knowledge Settings in Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34508e56 ">Knowledge User license AND Manage Salesforce Knowledge</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34508e56 ">To turn on Article Quality Analysis:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34508e56 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34508e56 ">To edit prompts in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34508e56 ">Manage Prompt Templates</td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure you’ve turned on [Salesforce Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_setup.htm&type=5&language=en_US), [Lightning Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_lightning_enable.htm&language=en_US&type=5), and Einstein in Einstein Setup.

1. From Setup, in the Quick Find box, enter AI Knowledge, and then select **AI Knowledge Settings**.
2. Turn on **Article Quality Analysis**.
    
    Article Quality evaluates articles using the default Analyze Knowledge Article Quality prompt. The default prompt includes standard validation checks and evaluation guidelines.
3. **Optional:** To add your own validation checks and evaluation guidelines, in the Article Quality Prompt Template section, click **Edit Prompt Template**.
    
    ![The Knowledge AI Settings setup page showing the Article Quality Analysis toggle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/knowledge/article_quality_setup.png)
4. **Optional:** In Prompt Builder, edit the Analyze Knowledge Article Quality prompt and add your validation checks and evaluation guidelines. To edit a prompt in Prompt Builder, see Manage Prompt Templates.
5. **Optional:** Save and activate the prompt template.

After you turn on Article Quality Analysis, Knowledge authors can analyze articles from the Article Analysis tab on the article record. If you use a custom Lightning Knowledge record page, also add the Knowledge Article Quality component to the page.

#### See Also

- [Add the Knowledge Article Quality Component to a Lightning Page](https://help.salesforce.com/s/articleView?id=service.knowledge_article_quality_add_component.htm&release=264.0.0&type=5 "If you use a custom Lightning Knowledge Record page, add the Knowledge Article Quality component to give Knowledge authors access to article quality analysis directly from the article record. If you use the default Lightning Knowledge Record page, the component is added automatically when you turn on Article Quality Analysis — skip this task.")
- [Analyze Knowledge Article Quality](https://help.salesforce.com/s/articleView?id=service.knowledge_article_quality_analyze.htm&release=264.0.0&type=5 "Article Quality Analysis evaluates your Knowledge articles and surfaces structural issues with the affected section and content, suggested corrections, and a priority rating. Run the analysis on a draft or published article, apply the corrections that fit your content, and re-analyze to verify.")