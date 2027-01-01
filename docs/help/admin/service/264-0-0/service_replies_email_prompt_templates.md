---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e317bced62694fa0dea3f8dc6bed96d25862bae33aada84fffc00a7acd9732a6
title: Use Pre-Made Email Templates to Draft ‌Service Emails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_replies_email_prompt_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_replies_email_prompt_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 559bbae697847ed0d94880cd29de0d019303213e77d509391efc60aa961f2191
description: Ask Einstein generative AI to draft some of your most common types of emails, such as introductions and follow-up nudges. Einstein pulls in the customer’s name and information from a case to customize your email, creating a personalized output every time.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Use Pre-Made Email Templates to Draft ‌Service Emails

Ask Einstein generative AI to draft some of your most common types of emails, such as introductions and follow-up nudges. Einstein pulls in the customer’s name and information from a case to customize your email, creating a personalized output every time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36375e61">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36375e61 ">To send service emails with Einstein generative AI:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36375e61 ">
                <p>Prompt Template User permission set</p>
                <p style="margin-bottom:0;">Einstein Service Email Assistant User permission set</p>
              </td>

            </tr>
          </tbody>
        </table>

Some email prompt templates are inactive by default. To use them, go to the Prompt Builder and activate the email templates that meet your business needs. After activation, they show up in the email composer on the Case page.

1. Open a case record and go to the Email tab.
2. In the email composer, click **Draft with Einstein**.
    
    ![The email composer showing the Draft with Einstein button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/reply_recommendations/reply_recs_case_draft_email_with_einstein.png)
3. Click **Use pre-made instructions…** and select the prompt template relevant to your service scenario. The pre-made instructions can be default instructions or custom instructions created by your company’s admin.
    
    ![The email composer showing the pre-made prompt templates.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/reply_recommendations/service_replies_select_prompt_template.png)
    
    A proposed draft email appears for review.
4. Review the output and edit it as you like before sending‌ it.
    
    ![The email composer showing the proposed draft email.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/reply_recommendations/service_replies_apologize_email_draft_preview.png)
5. Send the email.

Each time you choose pre-made email instruction, you get a personalized response.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_important.png)

Important This tool uses generative AI, which is known to include inaccurate or harmful responses. Before sharing externally, review the output for accuracy and safety. You assume responsibility for the output when sharing.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note

- The generated email may include placeholders for some case details. Review the generated email and manually add the missing details.
- Einstein supports drafting email in multiple languages based on your locale settings, but it doesn't automatically detect the case language when generating emails.

Einstein Service Emails supports Dutch, English, French, German, Italian, Japanese, Portuguese (Brazilian), Portuguese (Portugal), Spanish (Mexico), Spanish (Spain), and Swedish.

- **[Pre-made Email Templates](https://help.salesforce.com/s/articleView?id=service.service_replies_email_prompt_templates.htm&release=264.0.0&type=5)**  
    Here's a list of service email templates available for use in the email composer.

#### See Also

- [Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_about.htm&type=5&language=en_US)

## Pre-made Email Templates

Here's a list of service email templates available for use in the email composer.

  
| Name | description | benefit |
| --- | --- | --- |
| Apologize for Delayed Response | Drafts an email to apologize for a delayed response. | Maintains trust and goodwill. |
| Draft Customer Milestone Celebration Email | Drafts a celebratory email that notifies the customer of their milestone with the company. | Strengthens customer relationships and loyalty |
| Draft Email for Reopened Case | Drafts an email notifying the customer that their case was reopened. | Ensures customers feel heard and valued. |
| Draft Expiring Payment Method Email | Drafts an email to let customers know that their payment method expires soon. | Avoids service interruptions and reduces churn. |
| Draft Follow-Up Service Email | Drafts a follow-up email to customers who haven’t responded. | Accelerates case resolution and boosts service efficiency. |
| Draft Recovery Offer Email | Drafts an email to rebuild customer trust and offer compensation after a complaint is resolved. | Helps ‌turn dissatisfied customers into loyal advocates. |
| Draft Service Appointment Reminder Email | Drafts an email notifying the customer about an upcoming service appointment. | Reduces no-shows and improves operational efficiency. |
| Draft Service Email | Drafts an email response based on the case information. | Improves customer service efficiency. |
| Draft Service Introduction Email | Drafts a welcome email to new customers that outlines their available service options. | Helps customers find the available resources and support channels. |
| Draft SLA Breach Apology Email | Drafts an email that apologizes for a service level agreement breach. | Builds transparency and helps retain customer trust. |
| Follow-Up on Escalated Cases Email | Drafts a follow-up email for escalated cases. | Improves resolution times and customer satisfaction. |
| Request More Details Email | Drafts an email to request more details about the service request. | Improves service accuracy and satisfaction. |
| Summarize Case Resolution Email | Drafts an email to the customer that summarizes the steps taken to resolve a case. | Shows commitment to long-term satisfaction and helps customers retain key details. |
| Verify Customer Identity Email | Drafts an email to verify customer identity for secure transactions. | Prevents fraud and ensures secure transactions. |
| Thank You email | Drafts an email to thank customers after service interaction. | Improves customer relationships and boosts satisfaction. |