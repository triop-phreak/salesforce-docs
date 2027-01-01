---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1694226d19b367cf17ce213b22ce14efc9ecaa223819b3abee060a62095a9288
title: Add Billing Components to LWR Experience Cloud Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_self_service_lwr_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_self_service_lwr_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7cd20790a0950332ff94974d32d2523e68596d87cd9b4da304801e77615c3bf
description: Add billing self-service capabilities to any Experience Cloud site that uses Lightning Web Runtime (LWR) templates, including a site that you build yourself. Drag the Posted Invoices, Invoice Line Viewer, Invoice Payment Options, Self-Service Payment Confirmation, and Saved Payment Methods components onto your pages so that customers can view invoices, pay outstanding balances, and manage their saved payment methods from your own branded site.
products:
  - Revenue Cloud
release: "264"
---
# Add Billing Components to LWR Experience Cloud Sites

Add billing self-service capabilities to any Experience Cloud site that uses Lightning Web Runtime (LWR) templates, including a site that you build yourself. Drag the Posted Invoices, Invoice Line Viewer, Invoice Payment Options, Self-Service Payment Confirmation, and Saved Payment Methods components onto your pages so that customers can view invoices, pay outstanding balances, and manage their saved payment methods from your own branded site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22260e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22260e73 ">To use the Billing self-service components in an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22260e73 ">Billing Experience Cloud User permission set</td>

          </tr>
        </tbody>
      </table>

The [Self-Service Billing Portal](https://help.salesforce.com/s/articleView?id=ind.billing_self_service_portal.htm&release=264.0.0&type=5 "The self-service billing portal is a customer-facing Experience Cloud site that enables end users and community users to raise and track their billing inquiries and disputes. Your customers can view and download invoice PDF documents and quickly pay the outstanding balances of invoices by using supported payment methods. The self-service portal minimizes manual intervention and improves cash flow and customer satisfaction.") template gives you a ready-to-use site. These components add the same billing capabilities to any LWR site, including the Build Your Own (LWR) template.

These components are available in the components palette, under the **Layout** section, in Experience Builder.

- **Posted Invoices**: Shows a list of posted invoices for the current user's account.
- **Invoice Line Viewer**: Shows the line items of an invoice.
- **Invoice Payment Options**: Shows the payment methods available for an invoice, including saved payment methods. Customers can also add a new payment method, save it for future use, and then submit a payment.
- **Self-Service Payment Confirmation**: Shows whether a payment submitted from the Invoice Payment Options succeeded.
- **Saved Payment Methods**: Shows customers their saved payment methods and provides options to add or delete a saved payment method and set a default."

## Add a Billing Component to Your Page

1. In Experience Builder, open the page where you want to add the component.
2. In the components palette, under **Layout**, find the component that you want to add.
3. Drag the component onto your page.
4. Configure the component's properties.
    
    Required fields vary by component.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note Some components need redirect links to other components. For example, Invoice Payment Options redirects to the site page for payment confirmation.
5. Publish your site for the changes to take effect.