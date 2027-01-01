---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be17e170ccc4185f5f357c4cfc79893b54f3e9daae68434fdede33329688bbc6
title: Guidelines for Email System Forwarding with Email-to-Case
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/customizesupport_forwarding_guidelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.customizesupport_forwarding_guidelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33cd8f331d4719c249e6b3bf3ef202239b7b86105001f3990f5c541e9581b6c8
description: When your customers send an email to a support address such as support@mycompany.com, your email provider forwards the email to Salesforce. How you configure email forwarding can impact whether Email-to-Case correctly attaches emails and responses to related cases. When email threading works properly, your service reps can grasp the full history of the customer’s email inquiry.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Guidelines for Email System Forwarding with Email-to-Case

When your customers send an email to a support address such as _support@mycompany.com_, your email provider forwards the email to Salesforce. How you configure email forwarding can impact whether Email-to-Case correctly attaches emails and responses to related cases. When email threading works properly, your service reps can grasp the full history of the customer’s email inquiry.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.customizesupport_email_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the Salesforce editions and user interfaces that support Email-to-Case.">View supported editions</a>.</td></tr></tbody></table>

Email-to-Case uses information in the email headers to match an email to a case. If your email system’s forwarding changes the headers, Email-to-Case can’t identify the related case and add the email to the thread.

The steps to set up forwarding depend on your email provider. Before you start, give your email admin the email service address generated in Salesforce. This address is the address to forward to. To locate it, in Setup, go to the Email-to-Case page. In the Routing Addresses section, each routing address lists an auto-generated email service address.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_warning.png)

Warning When you forward emails to Email-to-Case, we strongly recommend keeping a copy in your inbox. This provides a backup of your inbound communication, in the event that one of your customizations unexpectedly causes issues in Email-to-Case.

To allow Email-to-Case to thread emails to cases correctly, follow these general guidelines.

- Configure one routing address to use in forwarding. When customers address emails to multiple service addresses, emails don’t thread to cases as expected.
- Avoid defining aliases that map to the same Email-to-Case service address. For example, some companies define aliases specific to a country, such as _support-us@mycompany.com_ and _support-uk@mycompany.com_, that point to the same support address, _support@mycompany.com_. If a customer sends an email to _support@mycompany.com_ and the _support-us@mycompany.com_ alias, the email system forwards multiple copies of the same email to Salesforce. As a result, Email-to-Case creates multiple cases and emails aren’t threaded properly.
- Avoid email rules that add disclaimers or tags before or after the email subject, such an \[External\] tag on emails that originate outside of the company. Changing the subject can break threading on some email clients. If your customer tries to reset the email subject, that change can also reset the email headers used in threading.

## Example: Set Up Forwarding in Microsoft Exchange 365

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_tip.png)

Tip Check the Microsoft 365 support website for specific setup steps. This example gives general guidelines to help email admins set up forwarding with Email-to-Case.

If Microsoft Exchange 365 is your email system, ask your email admin to set up forwarding in the Exchange Admin Center. We recommend that you avoid user-configured rules. When users apply redirect or forward rules in Outlook settings, those rules can alter email headers and impact threading. Some companies can also restrict users from forwarding to external domains.

Go to the Exchange Admin Center and create a contact. For the contact’s email address, copy in the email service address generated in Salesforce. Then, configure forwarding using these options.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d157447e121">Option</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d157447e124">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d157447e121 ">Full Inbox Forwarding</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d157447e124 ">Recommended. This option preserves email headers and can be configured to keep
              a copy of incoming emails in the user inbox. In the Exchange Admin Center, select
              the support mailbox under Recipients and enable forwarding. Specify the contact’s
              email service address generated by Salesforce as the address to forward to.</td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d157447e121 ">Mail Flow Rules</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d157447e124 ">
              <p>Recommended. When applied by the Exchange admin in the Exchange Admin Center, a
                redirect rule preserves headers during forwarding. Have your Exchange admin create a
                rule that’s applied when an email recipient includes your support address, such as
                support@mycompany.com. Define the rule to redirect the email to your contact’s
                address, which is the email service address generated by Salesforce.</p>
              <p style="margin-bottom:0;">Because
                user-applied rules cause header changes that break threading, we don’t recommend
                that users create rules in Outlook settings. If a user configures a forwarding
                rule in Outlook settings, Email-to-Case can't identify the sender because the mail
                system strips out the original sender address.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d157447e121 ">Distribution Lists</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d157447e124 ">If your support address doesn’t map to an actual user, a distribution list is a
              good method to forward emails to Email-to-Case. In the Exchange Admin Center, create
              a distribution group and add the email contact that you created as a member.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Add Routing Addresses for Email-to-Case](https://help.salesforce.com/s/articleView?id=service.customizesupport_configuring_routing_addresses.htm&release=264.0.0&type=5 "Set and configure routing addresses to redirect case submissions to the email services address provided by Salesforce. A case is created when the email address you specify is listed in the To, CC, or BCC fields of a customer email.")
- [Microsoft 365 Support](https://docs.microsoft.com/en-us/microsoft-365/admin/get-help-support)