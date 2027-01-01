---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 435fc5bec84ef4473fec81547258b3d8e9b049531b18078be55203a42ffd0e18
title: Understand How Generative AI Creates Sales Emails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/einstein_sales_emails_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.einstein_sales_emails_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b5c0a4f816df5b14e58864d3d88fd5e04441f69fc0e2667daa3ab4963c608f4
description: Sales Emails lets busy sales reps to speed up and expand deals through personalized and informed content that buyers love. Generative AI creates personalized emails for contacts and leads, and personalizes and contextualizes the emails, a method known as grounding. Learn about email types, how your data is used, and how Salesforce tracks usage.
products:
  - Sales Cloud
  - Cross Cloud
release: "264"
---
# Understand How Generative AI Creates Sales Emails

Sales Emails lets busy sales reps to speed up and expand deals through personalized and informed content that buyers love. Generative AI creates personalized emails for contacts and leads, and personalizes and contextualizes the emails, a method known as grounding. Learn about email types, how your data is used, and how Salesforce tracks usage.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Einstein for Sales add-on, which is available for an extra cost in <strong>Performance</strong> and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

## Sales Emails and Your Data

Sales Emails uses your Salesforce data to add context and personalization to the email types, a method known as grounding. To learn more about how generative AI keeps your data secure, see [Einstein Trust Layer](https://help.salesforce.com/articleView?id=generative_ai_trust_layer.htm&language=en_US). For Sales Emails, this data provides email grounding.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1179e78">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1179e81">Fields</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1179e84">What It Provides</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d1179e78 ">Contact</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d1179e81 ">
              <ul>
                <li>Account</li>

                <li>Name</li>

                <li>Title</li>

              </ul>
            </td>

            <td data-label="What It Provides" class="slds-cell-wrap" style="vertical-align:top;" headers="d1179e84 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d1179e78 ">Lead</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d1179e81 ">
              <ul>
                <li>Company</li>

                <li>Industry</li>

                <li>Name</li>

                <li>Title</li>

              </ul>
            </td>

            <td data-label="What It Provides" class="slds-cell-wrap" style="vertical-align:top;" headers="d1179e84 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d1179e78 ">User</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d1179e81 ">
              <ul>
                <li>Company</li>

                <li>Name</li>

              </ul>
            </td>

            <td data-label="What It Provides" class="slds-cell-wrap" style="vertical-align:top;" headers="d1179e84 ">The sales rep’s name and company.</td>

          </tr>
        </tbody>
      </table>

## Email Types

Sales reps can use these pre-made options to request a draft using generative AI. For partner users working in Experience Cloud, only the email types Introduce Myself, Nudge for Follow-Up, and Send a Meeting Invite are available.

  
| Email Type | Output | REQUIRED Actions |
| --- | --- | --- |
| Check In | A brief email to say hello and ask how the recipient is doing |   |
| Introduce Myself | An email that introduces the sales rep and suggests a brief meeting | Choose product record. |
| Nudge for Follow-Up | A follow-up to check in with the recipient and remind them of a previous email | Choose product record. |
| Reconnect | An email to ask how the recipient is doing, describe the benefits of working together, and suggest a brief meeting | Choose product record. |
| Send a Meeting Invite | An email to discuss the benefits of a product or service and to invite the recipient to a meeting | Choose product record. |

Reps can also use custom email types, created by an admin. An admin can add a related entity when creating a custom email type.

## Troubleshooting Sales Emails

Generative AI uses LLMs to generate the output. Because other organizations train LLMs, the output isn’t always what you expect. If the output doesn’t meet your expectations, you can generate a new output by starting over. The generated output from the previous attempt remains in the email composer and the new output is appended.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-einstein_sales-264-0-0-production-enus/77ae216b-f64d-4c22-924b-1527b3ed001f/images/icon_important.png)

Important This tool uses generative AI, which is known to include inaccurate or harmful responses. Before sharing externally, review the output for accuracy and safety. You assume responsibility for the output when sharing.

## Credit Usage and Tracking

Sales Emails charges only for the activity you use. Learn how your sales reps interact with AI and track your usage against your subscription allowance. Only orgs with Sales Emails enabled and sales reps with the Einstein Sales Emails permission set can contribute to your credit usage.

For each generative AI feature, credit usage depends on the number of LLM requests, the size of the prompt, and the size of the generated outputs. For Sales Emails, a request is created each time a sales rep uses Einstein to draft an email. The exact credit usage depends on the size of the email output.

To learn more or get updates on your Sales Emails credit usage, contact your Salesforce account executive.

#### See Also

- [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5&language=en_US)
- [Considerations for Generative AI Sales Emails](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_emails_considerations.htm&release=264.0.0&type=5 "Sales Emails lets your team use generative AI to create personalized and contextualized emails to send to your contacts and leads. But whether you’re an admin setting things or a sales rep powering through your day, keep these considerations in mind.")
- [Set Up Sales Emails](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_emails_setup.htm&release=264.0.0&type=5 "Get ready to add AI generated Sales Emails to your sales team’s toolbox. Turn on Sales Emails in Setup and then assign a permission set to your sales reps. If you use Gmail or Outlook email integrations, add the Einstein Sales Emails component to customized email application panes. Then your sales reps can use Einstein where they normally work.")
- [Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_about.htm&type=5&language=en_US)