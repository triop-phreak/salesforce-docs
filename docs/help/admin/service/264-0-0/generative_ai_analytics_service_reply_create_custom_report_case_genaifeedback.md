---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00e783655d3e5d905bad92cb6b42d518954d2d05e3da3b5dd0275c705711b26e
title: Create Custom Reports to Monitor User Feedback for Service Replies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/generative_ai_analytics_service_reply_create_custom_report_case_genaifeedback.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.generative_ai_analytics_service_reply_create_custom_report_case_genaifeedback.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce487511943d332de34270302c55695ac96c72995a2fbd79e72988e7b38efc89
description: Create a custom report type and custom report monitor the user feedback and analyze the performance of service replies while handling cases.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Create Custom Reports to Monitor User Feedback for Service Replies

Create a custom report type and custom report monitor the user feedback and analyze the performance of service replies while handling cases.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with an Einstein for Sales, Einstein for Platform, Einstein for Service, Einstein 1 Service, or Einstein GPT Service add-on. To purchase add-ons, contact your Salesforce account executive.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14690e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14690e65 ">To create custom reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14690e65 ">Create and Customize Reports </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14690e65 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14690e65 ">AND</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14690e65 "> </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14690e65 ">Manage Custom Report Types </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14690e65 ">To turn on data collection:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14690e65 ">View Setup </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14690e65 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14690e65 ">AND</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14690e65 ">&nbsp;</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14690e65 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To collect generative AI audit and feedback data, [Set Up Einstein Generative AI Audit and Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_enable.htm&type=5&language=en_US). Before you create the custom report types make sure you've created the relationships for the Case and Messaging objects. See [Link Case and Messaging DMOs to Generative AI Data](https://help.salesforce.com/s/articleView?id=service.generative_ai_analytics_service_reply_create_relationships.htm&release=264.0.0&type=5 "Create relationships between your custom data model objects (DMOs) and the generative AI data model objects (DMOs).").

1. From Setup, in the Quick Find box, enter Report Types, and then select Continue.
2. Click **New Custom Report Type**.
    - For the primary object, select GenAIFeedback.
    - Enter a label name, api name, and a description.
    - For the category, select **Data Cloud**, and then click **Next**.
3. Define the relationship between the related objects.
    - For GenAIGtwyObjRecord, create A to B Relationship, which means that each A record must have at least one related B record.
    - For Messaging Session or Live Chat Transcript (or both if you’re using bothMesseging for In-app and Salesforce Chat), create a B to C relationship, which means that each B record must have at least one related C record.
    - For Case, create a C to D relationship, which means that each C record must have at least one related D record.
        
        ![Visual representation of the relationships between the object](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/reply_recommendations/gen_ai_dmo_feedback_rel_custom_report_type.png)
4. Save your changes.
5. Now, from the App Launcher, find, and select Reports.
6. Click **New Report** and for the category select **Data Cloud**.
7. Choose the report type that you created, then click Start Report.
8. Add or remove fields, group by rows and columns, filter report data, or add a chart. Customize your report until it shows exactly the data that you need.
9. Click Save, and give your report a name and description. With access and sharing in mind, save the report in an appropriate folder. Now you and your users can use this report to analyze and monitor the user feedback on the AI responses.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)
    
    Note Currently, it's not possible to identify if a user actually used the generated response.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_example.png)

Example

The case with feedback count report shows the user feedback received for the generated responses related to the case and the action taken by the user on the response. In the action column, generation-edit, means that a human user manually edited the generated response. Shown means the generated response was displayed. Accepted means that the generated response was used as is.

![A screenshot of the feedback count report](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/reply_recommendations/gen_ai_custom_report_user_feedback_case_response.png)