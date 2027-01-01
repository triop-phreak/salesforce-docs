---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1aac73240fc5ce987976d778718e33a76a84dc3102c6f984b5145e03f4277487
title: Access the Article Recommendations Action’s Output
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/einstein_article_recommendations_access_flow_output.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.einstein_article_recommendations_access_flow_output.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e9760e5cfe6de39495a0c9a20b6f26e05326f0b96e3b187033931ddaa57d8be
description: To use the recommendations, assign the output from the Article Recommendations action to a collection variable. Then, loop through the collection variable to access the recommended articles and their fields.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Access the Article Recommendations Action’s Output

To use the recommendations, assign the output from the Article Recommendations action to a collection variable. Then, loop through the collection variable to access the recommended articles and their fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90512e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90512e55 ">To assign permission sets: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90512e55 ">Assign Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90512e55 ">To customize Einstein Article Recommendations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90512e55 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The flow action may return articles that aren’t externally visible . To display articles to customers outside your organization, [add logic that checks the articles are publicly available](https://help.salesforce.com/s/articleView?id=service.einstein_article_recommendations_access_flow_output.htm&release=264.0.0&type=5).

1. On the Elements tab, drag the Assignment element onto the canvas.
2. Assign the JSON output of the Article Recommendations action to an Apex-Defined output variable.
    
    ![A new apex-defined variable to hold items from the Article Recommendations JSON list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/article_recommendations/ear_new_variable.png)
3. Add a Loop element to iterate through each item in the variable list.
4. Inside the loop, drag the Get Records element onto the canvas to filter through the Knowledge Article Version Records.
5. To find the published recommended articles, add a condition that matches the Knowledge Article Version ID to the ID of the current item from the loop. Add conditions to check that your articles exist and that they’re publicly available.
    
    ![A new Get Records action that checks the article id matches the current item from the loop and it is publicly visible.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/article_recommendations/ear_get_records.png)
    
    This example filters knowledge articles that aren’t included in the public knowledge base IsVisibleInPkb.
6. Assign the list of recommended articles to a variable. From there you can use the variable to process the list into a reader-friendly format such as a [new screen](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screen.htm&type=5&language=en_US) or [email](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_sendemail.htm&type=5&language=en_US).

- **[Sample Flow to Send Recommended Articles in an Auto-Response Email](https://help.salesforce.com/s/articleView?id=service.einstein_article_recommendations_sample_flow.htm&release=264.0.0&type=5)**  
    When a customer opens a new case, this flow sends case-relevant knowledge articles in an auto-response email.