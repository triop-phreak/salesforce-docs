---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac2b5bc69e23cb98016523c11f8d397fe9e0f11b17002bebe883054056ed77e0
title: Guidelines for Working with Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cases_edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cases_edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50691c232ae137bc93b6aa3295d0fb9a69fe19044bce2154f780940c372ec497
description: A case is a customer question or feedback, and the customizations and features set up by your admin determine the fields and related lists you see on a case. Learn how you can get the most out of working with cases.
products:
  - Service Cloud
release: "264"
---
# Guidelines for Working with Cases

A case is a customer question or feedback, and the customizations and features set up by your admin determine the fields and related lists you see on a case. Learn how you can get the most out of working with cases.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d170763e55">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d170763e55 ">To view cases:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d170763e55 ">Read on cases</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d170763e55 ">To update cases:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d170763e55 ">Edit on cases</td>

        </tr>
      </tbody>
    </table>

## Updating Cases

- When you change a contact, the account doesn’t update to the contact’s account, but you can edit the account yourself.
- Contacts who are portal users can only view cases associated with the account on their contact record.
- When you change an account, manual shares on a case are deleted for users who don’t have read access on the new account.
- When support reps check Escalated in case details, an arrow icon appears before the subject. The icon shows in the highlights panel, list view, and compact preview modal, so that support reps know the escalation status at a glance.
- If set up, select **Send notification email to contact** to let the contact know that you’ve updated the case. An email is sent only if you have access to the contact.
- If set up, select **Assign using active assignment rules** to reassign a case using an assignment rule. If the case doesn’t match rule criteria, it’s reassigned to your organization’s default case owner.
- If set up, click **Sharing** to share a case with other users, groups, or roles.
- If set up, close a case by selecting Closed under Status. Otherwise, click **Close Case** and change any fields as needed. If knowledge article submissions are set up, click **Save and Create Article** to store information that would help others close similar cases. When the draft article you submit is published, it’s attached to the case and available in the knowledge base for easy reference.
- If set up, a Web-to-Case Information section lists information entered by the customer who created the case from a website form.
- The Manage Cases app permission is required to edit, delete, transfer, and create cases, and contains the Edit Case, Delete Case, Transfer Cases, and Create Case permissions. If any of the individual permissions are removed from a profile or permission set, the Manage Cases app permission is disabled.

## Using Case Related Lists

- To reply and work with cases created from Email-to-Case, use the Emails related list.
- To view the required steps in a support process or to add the date of a completed milestone, use the Case Milestones related list.
- To add files to a case, drag them onto the Files or Attachments related list. You can only drag files in Lightning Experience.
- To find articles from your organization’s knowledge base to help solve a case, use the Articles related list. To initiate a search, type keywords. Attach relevant articles to the case to track solutions and help others solve similar cases. Attached articles appear on the related list. If you create a draft article while closing a case, the article appears on the related list after the draft article is published.
- To find solutions (version 1.0 of articles) to help solve a case, use the Solutions related list. If solution categories are set up, choose them to refine your search, along with keywords. If suggested solutions are set up, click **View Suggested Solutions** to see relevant solutions. The solutions are suggested based on relevancy and case similarity.

## Reporting on Cases

- On the Reports tab, the Support Reports folder includes such case reports as case history, cases created, created by agent (service rep), and which agents own open cases.
- You can also create your own customized case reports on the Reports tab. For example, create a report to view a list of open cases sorted by priority.

## Replying to Cases from Chatter Answers (Not Available in Lightning Experience)

- To reply to a case converted from a question on a web site, type your response in the Chatter-like feed, and click **Answer Customer**. Your response is tracked on the Case Comments related list.
- Case comments marked Public display as private messages from customer support in Chatter Answers. They don’t display to the entire site. For example, if a support rep adds a public case comment, it displays only to the case’s contact private messages in Chatter Answers. Support reps can read all private and public case comments.

#### See Also

- [Case Fields](https://help.salesforce.com/s/articleView?id=service.cases_fields.htm&release=264.0.0&type=5 "Case records contain information about the case progress and its associated records.")
- [Case History](https://help.salesforce.com/s/articleView?id=service.case_history.htm&release=264.0.0&type=5 "The Case History related list on a case detail page tracks the changes to the case. Any time a user modifies any of the standard or custom fields whose history is set to be tracked on the case, a new entry is added to the Case History related list. All entries include the date, time, nature of the change, and who made the change. Modifications to the related lists on the case are not tracked in the case history.")
- [What’s a Case Team?](https://help.salesforce.com/s/articleView?id=service.caseteam_def.htm&release=264.0.0&type=5 "A case team is a group of people that work together to solve cases. For example, a case team can include support reps, support managers, and product managers.")
- [Assign Cases](https://help.salesforce.com/s/articleView?id=service.cases_assign.htm&release=264.0.0&type=5 "You can assign cases to users or queues in various ways.")
- [Working with Case Emails in Salesforce Classic](https://help.salesforce.com/s/articleView?id=service.cases_email.htm&release=264.0.0&type=5 "Cases generated via Email-to-Case or On-Demand Email-to-Case display in an Emails related list. The Emails related list includes all emails sent by your customer regarding a particular case, as well the email threads between you and your customer. The first 77 characters of an email message appear in the related list so that you can see what the message is about without having to click on it.")
- [View the Case Milestones](https://help.salesforce.com/s/articleView?id=service.cases_milestones.htm&release=264.0.0&type=5 "The Case Milestones related list on a case detail page displays a list of milestones that automatically apply to the case due to an entitlement process.")