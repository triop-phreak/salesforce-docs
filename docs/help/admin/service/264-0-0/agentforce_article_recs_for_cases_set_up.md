---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48dfea04b3cb091dfd1b94f4b6978ac480b58eea7df4cccff619821d01a54cef
title: Set Up Agentforce Article Recommendations for Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/agentforce_article_recs_for_cases_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.agentforce_article_recs_for_cases_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27c7cf866e80d068dbc3b934728b9111cc60a98b426c6ae4a20b6111724d216c
description: Help your service reps resolve customer cases by automatically suggesting relevant knowledge articles based on case data.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Set Up Agentforce Article Recommendations for Cases

Help your service reps resolve customer cases by automatically suggesting relevant knowledge articles based on case data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions. Not available in partner edition orgs.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70285e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70285e65 ">To set up Agentforce Article Recommendations for Cases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70285e65 ">
              <p>Service Cloud Admin User permission set AND</p>
              <p>Data Cloud Admin permission set AND</p>
              <p>Customize Application AND</p>
              <p style="margin-bottom:0;">Salesforce Knowledge enabled</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70285e65 ">To use Agentforce Article Recommendations for Cases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70285e65 ">
              <p>Service Cloud User permission set AND</p>
              <p>Data Cloud User permission set AND</p>
              <p>Knowledge Access permission set AND</p>
              <p>Use Agentforce Article Recommendations for Cases permission set AND</p>
              <p style="margin-bottom:0;">Run Flows Access permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Article Recommendations for Cases uses Data360 to index your knowledge base and power responses. Data Cloud must be active in your org to use Article Recommendations for Cases.

1. In Setup, enter and select Article Recommendations.
2. Under the Agentforce Article Recommendations for Cases header, turn on Data 360. Agentforce Article Recommendations for Cases requires an active Data360 instance.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)
    
    Note Agentforce Article Recommendations for Cases doesn’t currently support companion orgs.
3. Activate Agentforce Article Recommendations for Cases by flipping the toggle.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_important.png)
    
    Important If you’re migrating from [Einstein Article Recommendations for Cases](https://help.salesforce.com/s/articleView?id=service.einstein_article_recommendations_enable.htm&language=en_US), activating Agentforce Article Recommendations for Cases makes Einstein Article Recommendations for Cases inaccessible. You can revert to Einstein later.
4. Customize your case grounding fields by editing the **Get Recommendations on Cases** flow in Flow Builder. By default, Agentforce uses data from the standard Case Subject and Description fields.
5. Select an [Agentforce Data Library](https://help.salesforce.com/s/articleView?id=ai.data_library_parent.htm&language=en_US) to ground your article recommendations on, or create a Data Library by clicking **Go To Agentforce Data Library Setup**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)
    
    Note All Agentforce Data Libraries consume Data360 credits.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_important.png)
    
    Important Agentforce Article Recommendations for Cases supports only the standard Knowledge Agentforce Data Library. Custom retrievers are not supported.
6. In the **Add the Knowledge Component to Case Page Layout** section, click Go To Lightning App Builder to add the Knowledge component to the Case page layout.
    
    Adding the Knowledge component to the page layout helps your service reps view the recommended knowledge articles for cases in context.
7. Save your work.