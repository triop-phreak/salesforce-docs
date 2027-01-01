---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1cc1552b4424dc17897f86bf1a73f8b140c189beb8b22b823991c41d28c8e722
title: Turn On Email Delivery of Invoices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_setup_email_delivery.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_setup_email_delivery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76d4e95b10ca9cb1f2401db0be8d72cbddf472283d814e27a5dce023c6759a65
description: Send emails with invoice information along with invoice PDF documents to your customers.
products:
  - Revenue Cloud
release: "264"
---
# Turn On Email Delivery of Invoices

Send emails with invoice information along with invoice PDF documents to your customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85802e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85802e75 ">To enable Billing features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85802e75 ">Billing Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Billing, and then select **Billing Settings**.
2. Turn on Configure Email Delivery Settings.
    
    The Default Invoice Email Template email template is preselected as the default template for generating the email body.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important

For Salesforce orgs that are created in Winter ’26, after your Billing Admin enables Configure Email Delivery Settings, Default Invoice Email Template is preselected as the default email template.

For Salesforce orgs that are created before Winter ’26 and have Configure Email Delivery Settings already enabled, to view the preselected Default Invoice Email Template email template, your Billing admin must complete the one-time task of turning off Configure Email Delivery Settings and turning it on again.

After your billing admin turns on the configure email delivery settings feature, your billing admin or billing operations users can define invoice email delivery configuration and preferences and [email invoice information along with invoice PDF documents to your customers](https://help.salesforce.com/s/articleView?id=ind.billing_invoice_pdf_document_delivery_through_email.htm&release=264.0.0&type=5 "Ensure regional compliance by sending invoices through emails to your customers after the invoices are posted and before the payment due date. Customize your preferences at various levels in your Salesforce org to choose the way emails are delivered to your customers.").

#### See Also

- [Send Invoices Through Email](https://help.salesforce.com/s/articleView?id=ind.billing_invoice_pdf_document_delivery_through_email.htm&release=264.0.0&type=5 "Ensure regional compliance by sending invoices through emails to your customers after the invoices are posted and before the payment due date. Customize your preferences at various levels in your Salesforce org to choose the way emails are delivered to your customers.")