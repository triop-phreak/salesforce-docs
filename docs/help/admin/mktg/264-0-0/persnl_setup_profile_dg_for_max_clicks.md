---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f691c863e64537ba1321002b98f9a6817fec59831dadadf07116d2bf9a44ec20
title: Configure Profile Data Graph for the Maximize Clicks Recommender
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_profile_dg_for_max_clicks.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_profile_dg_for_max_clicks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9635d7ff3f1aab1ffd899de15f1411289cd4e16c95db3101ce917cf8fa929781
description: To use the maximize clicks recommender, make sure to configure these relationships and add these objects and fields to the profile data graph.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure Profile Data Graph for the Maximize Clicks Recommender

To use the maximize clicks recommender, make sure to configure these relationships and add these objects and fields to the profile data graph.

Before configuring a profile data graph for use with the maximize clicks recommender, for the Knowledge Article Engagement object relationships, create a N:1 (ManyToOne) active relationship between its Knowledge Article Version field and the Knowledge Article Version Id field of the Knowledge Article Version object.

    
| Object | Field | Cardinality | Related Object | Related Field |
| --- | --- | --- | --- | --- |
| Knowledge Article Engagement | Knowledge Article Version | ManyToOne | Knowledge Article Version | Knowledge Article Version Id |

Use the instructions in [Create a Data Graph](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_data_graph.htm&language=en_US), but select the fields and objects listed here.

1. Select **Unified Link Individual**, and click + to add it.
2. Select **Individual**, and click + to add it
3. Add Knowledge Article Engagement to the data graph.
4. Next to Knowledge Article Engagement, click + and then select **Knowledge Article Version**.
5. Select these related objects, and add the required fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)
    
    Note Some fields are preselected for some objects. Leave those fields selected.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:27.027027027027025%">
              <col style="width:27.027027027027025%">
              <col style="width:45.945945945945944%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5171e95">Related Object</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5171e97">Field Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5171e99">Field API Name</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Related Object" class="slds-cell-wrap" rowspan="14" style="vertical-align:top;" headers="d5171e95 ">Knowledge Article Engagement</td>
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e97 ">Created Date</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e99 ">CreatedDate__c</td>
              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e97 ">Individual ID</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e99 ">IndividualId__c</td>
              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e97 ">Key Qualifier Individual</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e99 ">KeyQualifierIndividual__c</td>
              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e97 ">Key Qualifier Knowledge</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e99 ">KeyQualifierKnowledge__c</td>
              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e97 ">Article Engagement Id</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e99 ">ArticleEngagementId__c</td>
              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e97 ">Key Qualifier Knowledge Article Version</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e99 ">KeyQualifierKnowledgeArticleVersion__c</td>
              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e97 ">Knowledge Article Egagement Id</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e99 ">KnowledgeArticleEgagementId__c</td>
              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e97 ">Knowledge Article Version</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e99 ">KnowledgeArticleVersion__c</td>
              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e97 ">Engagement Channel</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e99 ">EngagementChannel__c</td>
              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e97 ">Engagement Channel Action</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e99 ">EngagementChannelAction__c</td>
              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e97 ">Engagement Channel Type</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e99 ">Engagement Channel Type__c</td>
              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e97 ">Engagement Verb</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e99 ">EngagementVerb__c</td>
              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e97 ">Name</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e99 ">Name__c</td>
              </tr>
              <tr class="">
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e97 ">Personalization</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e99 ">Personalization__c</td>
              </tr>
              <tr class="">
                <td data-label="Related Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e95 ">Knowledge Article Version</td>
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e97 ">Key Qualifier Knowledge Article Version Id</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e99 ">KeyQualifierKnowledgeArticleVersionId__c</td>
              </tr>
              <tr class="">
                <td data-label="Related Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e95 ">&nbsp;</td>
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e97 ">Knowledge Article Version Id</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e99 ">KnowledgeArticleVersionId__c</td>
              </tr>
              <tr class="">
                <td data-label="Related Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e95 ">&nbsp;</td>
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e97 ">Article Number</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e99 ">ArticleNumber__c</td>
              </tr>
              <tr class="">
                <td data-label="Related Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e95 ">&nbsp;</td>
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e97 ">Main Industry</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e99 ">MainIndustry__c</td>
              </tr>
              <tr class="">
                <td data-label="Related Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e95 ">&nbsp;</td>
                <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e97 ">Name</td>
                <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d5171e99 ">Name__c</td>
              </tr>
            </tbody>
          </table>
6. Add the direct or related attributes that you want to use for decision targeting or recommendation filters.
7. Add the Data 360 segments or insights that you want to use when making targeting decisions.
8. To review the structure of the JSON blob, click **Preview**.
9. Save and build the data graph.