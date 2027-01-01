---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c965bbceb78e7c380322c1561fe73e6be89b45ec38f3534e3aa8da818039c1b6
title: Set Up Auto-Response Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/creating_auto-response_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.creating_auto-response_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27a8eec1acec532a96970e481897b3f85d3678bc80ccc6f5f81d442a1cb8ead6
description: Auto-response rules let you automatically send email responses to lead or case submissions based on the record’s attributes. For example, you can send an automatic reply to customers to let them know someone at your company received their inquiry.
products:
  - Service Cloud
release: "264"
---
# Set Up Auto-Response Rules

Auto-response rules let you automatically send email responses to lead or case submissions based on the record’s attributes. For example, you can send an automatic reply to customers to let them know someone at your company received their inquiry.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d163112e58">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d163112e58 ">To create auto-response rules:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d163112e58 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

Create auto-response rules for leads captured through a Web-to-Lead form and for cases submitted through a:

- Self-Service portal
- Customer Portal
- Web-to-Case form
- Email-to-Case message
- On-Demand Email-to-Case message

Case auto-response rules are also available in the Essentials edition.

Create as many response rules as you like based on any attribute of the incoming lead or case. Keep in mind that you can activate only one rule for leads and one rule for cases at a time. Your team can see the email responses in the Activity History related list for the lead or contact and in the Email related list on cases.

Emails sent from case auto-response rules don’t count towards the daily limit for outbound email messages.

## Create Auto-Response Rules

To create a Web-to-Lead response rule, from Setup, enter Auto-Response Rules in the Quick Find box, then select **Lead Auto-Response Rules**. To create a response rule for cases, from Setup, enter Auto-Response Rules in the Quick Find box, then select **Case Auto-Response Rules**. On the Auto-Response Rules page:

1. Click **New**.
2. Enter the rule name.
3. To activate this rule, select **Active**.
4. Click **Save**.
5. Create rule entries.

## Create Response Rule Entries

1. Click **New** from the rule detail page.
2. Enter a number to specify the order this entry is processed.
    
    - The rule processes entries in this order. The rule stops processing at the first matching entry, and then Salesforce sends the email using the specified email template.
    - If no auto-response rules apply, then Salesforce sends an email using the default template specified on the Web-to-Case or Web-to-Lead Settings page.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note To create an error-proof rule, always create the last rule entry with no criteria. This rule entry catches any leads or cases that the previous rule entries did not. This practice is especially important for Email-to-Case and On-Demand Email-to-Case, which don't have default templates.
3. Enter your rule criteria:
    - Choose criteria are met and select the filter criteria that a record must meet to trigger the rule. For example, set a case filter to Priority equals High if you want case records with the Priority field marked High to trigger the rule.
        
        If your organization uses multiple languages, enter filter values in your organization’s default language. You can add up to 25 filter criteria of up to 255 characters each.
        
        When you use picklists to specify filter criteria, the selected values are stored in the organization's default language. If you edit or clone existing filter criteria, first set the Default Language on the Company Information page to the same language that was used to set the original filter criteria. Otherwise, the filter criteria may not be evaluated as expected.
    - Choose formula evaluates to true and enter a formula that returns a value of “True” or “False.” Salesforce triggers the rule if the formula returns “True.” For example, the formula `AND(ISPICKVAL(Priority,"High"),Version<4.0)` triggers a rule that automatically responds with the selected template when the Priority field on a case is set to High and the value of a custom field named Version on the case is less than four.
4. Enter the name to include on the From line of the auto-response message.
5. Enter the email address to include on the From line of the auto-response message. This email address must be either one of your verified organization-wide email addresses or the email address in your Salesforce user profile. This email address must be different than the routing addresses that’s used for Email-to-Case.
6. If you want, enter a reply-to address.
7. Select an email template.
8. If you’re creating a response rule entry for Email-to-Case, select Send response to all recipients to send auto-response messages to anyone included in the To and Cc fields in the original message.
9. Save your work.

- **[Differences Between Auto-Response Rules and Workflow Email Alerts](https://help.salesforce.com/s/articleView?id=service.rules_differences_auto_workflow.htm&release=264.0.0&type=5)**  
    Auto-response rules and workflow email alerts provide similar functionality. This table lists some of the differences between workflow alerts and auto-response rules, so you can decide which process to use.