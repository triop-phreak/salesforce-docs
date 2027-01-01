---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e541de36beeb59fcc80edd3278c06958d376082c96f2650923cc5971a3359f79
title: Use the Salesforce Merge Language in Classic Email Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/merge_fields_email_templates_cex.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.merge_fields_email_templates_cex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7143b0f4b224cabfa9ab570524ae522b92fab662779b0c4179aa1e91976c890
description: Classic email templates use the Salesforce Merge Language (SML) only. Read these considerations for using SML.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Use the Salesforce Merge Language in Classic Email Templates

Classic email templates use the Salesforce Merge Language (SML) only. Read these considerations for using SML.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;" id="merge_fields_email_templates_cex__mass_email_edition_exceptions"><a name="merge_fields_email_templates_cex__mass_email_edition_exceptions"><!-- --></a>Mass email not available in: <strong>Essentials</strong>,
              <strong>Personal</strong>, <strong>Contact Manager</strong>, and <strong>Group</strong> Editions
            </p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">HTML and Visualforce email templates are not available in Salesforce Classic:
              <strong>Essentials</strong> and <strong>Personal</strong> Editions
            </p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note

In Summer ‘18, we introduced the Handlebars Merge Language (HML) for email templates in Lightning Experience. If your email template has merge fields with three curly braces ({{{), you’re using an HML email template. If the merge fields have one curly brace ({), or an exclamation mark (!), you’re using a SML (Salesforce Merge Language) email template. Lightning templates created since Summer ‘18 are HML email templates.

## Guidelines for Syntax and Formatting

The syntax consists of an open curly brace and exclamation point, followed by the object name, a period, the field name, and a closing curly brace. For example, if you want to include the account number of your recipient, you could enter ID: {!Account.AccountNumber}, and your recipient's email displays ID: 001234567890123.

A merge field’s syntax can vary depending on where you're using the field. Most merge fields for email templates correspond directly with record fields.

To make sure you're using the correct syntax, select merge fields from the merge field picker.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important

- If two or more custom objects have matching names or labels, only one of the objects appears when you select from available merge fields. Make sure that all custom objects have unique names and labels so that you can select merge fields from any of the objects.

## Guidelines for Using Merge Fields

- General:
    - Don’t use a hyperlink formula field in the subject of an email template or in the body of a text email template.
    - In Classic email templates, you can add substitute text to any merge field. Substitute text appears in a sent email if the merge record does not contain data for that field. To add substitute text, place a comma after the field name and enter the text before the closing bracket, for example: `Dear {!Contact.FirstName, Valued Customer}`. When you save the template, the merge field appears in the template as `Dear {!BLANKVALUE(Contact.FirstName, "Valued Customer")}`. In this example, if there is no information in the First Name field of the contact record, the email you create with your template begins with “Dear Valued Customer”.
    - User fields are also known as Sending User fields for administrators and users with the “Manage Users” permission. Use them in email templates when referencing the person sending the email.
    - Administrators and users with the “Manage Users” permission can use Receiving User merge fields for email templates to reference the recipient of the email.
- Campaigns: Campaign member merge fields cannot be used with other types of merge fields in the same email template. For example, if you create an email template using a campaign member merge field and you want to include the title of the recipient, use {!CampaignMember.Title} instead of {!Lead.Title} or {!Contact.Title}.
- Cases:
    - When account merge fields are included in an email template and this template is selected after a contact is added to the email To field, the account merge fields are populated from the contact's account, not the case's account.
    - If you have enabled Email-to-Case or On-Demand Email-to-Case, you can create email templates that support agents can use to respond to case emails. These templates can include merge fields that display information from the original email in the response.
- Connection Finder: Custom email templates must contain the survey URL. `{!Contact.PartnerSurveyURL}` is available as a contact merge field when creating templates.
- Contacts: You can use custom Contact or Lead fields for merging, but only for documents generated from that field’s object. For example, a custom Contact field can only be used for templates for contacts.
- Leads: You can use custom Contact or Lead fields for merging, but only for documents generated from that field’s object. For example, a custom Lead field can only be used for templates for leads.
- Orders: Merge fields for products on orders in email templates aren’t supported.
- Workflow: To use merge fields from user records in email templates, select from these merge field types:
    
    - User Fields—Use these merge fields to represent the sending user. Merge fields named {!User.field\_name} return values from the user record of the person who created or updated the record that triggered the workflow rule.
    - Workflow Target User Fields—Use these merge fields only in email templates for workflow rules on the User object. Merge fields named {!Target\_User.field\_name} return values from the user record that was created or updated to trigger the workflow rule.
    - Approval Process merge fields can be used in email templates, but not mail merge templates.
    
    This release contains a beta version of workflow on the User object that is production quality but has known limitations. To provide feedback and suggestions, go to [IdeaExchange](http://success.salesforce.com/ideaView?id=08730000000Br80AAC).

#### See Also

- [Use the Salesforce Merge Language in Lightning Email Templates](https://help.salesforce.com/s/articleView?id=sales.merge_fields_email_templates_lex.htm&release=264.0.0&type=5 "Read these considerations for using merge fields from the Salesforce Merge Language in Lightning email templates.")
- [Considerations for Using Merge Fields in Email Templates and Letterheads](https://help.salesforce.com/s/articleView?id=sales.merge_fields_email_templates.htm&release=264.0.0&type=5 "A merge field is a placeholder used in an email, letterhead, mail merge template, custom link, or formula to incorporate values from a record. When you send the email, the placeholder populates with the data from the record or records of the people you’re emailing.")
- [_Knowledge Article:_ Use Fields from a Related Object in a Mail Merge](https://help.salesforce.com/s/articleView?id=000384840&type=1&language=en_US)