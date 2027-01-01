---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e1e1dc1702acbf4794f14e3c2f8045c0d6850c1107b10db3eadd7032a5c7552
title: Monitor and Analyze Einstein Service Replies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/generative_ai_analytics_service_reply_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.generative_ai_analytics_service_reply_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9dff94480548f9939859a2a6556a8c245afc97b08322be84bf1f8bb8379c5458
description: Evaluate and track the effectiveness of Einstein Service Replies in your organization by creating custom report types that connect case and messaging session data with generative AI audit and feedback data.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Monitor and Analyze Einstein Service Replies

Evaluate and track the effectiveness of Einstein Service Replies in your organization by creating custom report types that connect case and messaging session data with generative AI audit and feedback data.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Products or Features</strong></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Data 360</li>

              <li>Service Cloud</li>

              <li>Einstein Generative AI</li>

              <li>Einstein Generative AI Feedback </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Roles and Permissions</strong></td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <ul>
              <li>Data Cloud Admin permission set OR Data Aware Specialist permission set</li>

              <li> View Setup and Customize Application</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

Two key metrics that can provide valuable insights:

- Monitoring the frequency of AI-generated responses per case helps evaluate system usage and direction. High volumes may indicate strong adoption or complex issues needing multiple AI interactions. Low counts might suggest limited use or preference for human intervention. Analyzing these patterns informs necessary adjustments and improvements.
- Analyzing user feedback, positive and negative, is crucial for determining the effectiveness of AI-generated replies and identifying areas for refinement. Positive feedback highlights successful AI interactions.

To report and analyze generative AI activity on Service Reply use cases that are related to case information, connect the case information and the associated messaging sessions with the generative AI data.

Case and messaging session information are stored in Salesforce CRM objects.

- Cases are records that are used to track and resolve customer issues. Case records contain information about the case progress and its associated records and can be accessed through Case object.
- [Enhanced Chat](https://help.salesforce.com/s/articleView?id=service.reimagine_miaw.htm&type=5&language=en_US) is one of the channels used in Service Cloud to provide your customers with a personalized messaging experience from your mobile app or website to the Service Console. The messaging session object includes information about the messages exchanged. If you are still using legacy [Salesforce Chat](https://help.salesforce.com/s/articleView?id=service.miaw_replacing_chat_considerations.htm&type=5&language=en_US), you’ll be working with the live chat transcript object.
- [Generative AI audit and feedback data](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback.htm&type=5&language=en_US) is stored in Data 360 DMOs.

Here’s a diagram that illustrates the components of this solution and the connections between them.

![A flowchart illustrates a data report generation process.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/reply_recommendations/connect_crm_obj_to_gen_ai_audit_feedback.png)

Let's review the steps required to implement this solution.