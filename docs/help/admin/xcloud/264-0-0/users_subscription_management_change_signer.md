---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29f503e3a1398b3745068452ab1972d3a0dcb24b6c2cf679086a8fe12f8e05a9
title: Assign an Approver to Complete a Self-Service Quote with Docusign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/users_subscription_management_change_signer.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.users_subscription_management_change_signer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34cf5a205d7b8453b10859bde1142efe9c30cfbe8beb47c478f921c01012dd0f
description: If you prepare a purchase but need someone else to sign for it, you can pass the documents to another person to complete the signing process.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Assign an Approver to Complete a Self-Service Quote with Docusign

If you prepare a purchase but need someone else to sign for it, you can pass the documents to another person to complete the signing process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107917e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107917e52 ">To use the Your Account app:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107917e52 ">Manage Billing or the Manage Subscriptions in Your Account: Identity User permission set</td>
          </tr>
        </tbody>
      </table>

1. [Launch the Your Account app](https://help.salesforce.com/s/articleView?id=xcloud.users_launch_subscription_mgmt.htm&release=264.0.0&type=5 "Open the Your Account app from one of these areas depending on your edition.").
2. [Add the products and licenses that you want to buy](https://help.salesforce.com/s/articleView?id=xcloud.users_add_products_subscription_management.htm&release=264.0.0&type=5 "Purchase new products and licenses for your Salesforce org using the Your Account app. Products are pieces of Salesforce functionality, such as Sales Cloud, Sales Dialer, or extra file storage.").
3. Click **Order & Sign**.
4. Click **Sign Later**.
5. Check your inbox for an email from Docusign. To proceed in Docusign, click the link in the email.
6. In Docusign, click **Other Actions**. Then click **Assign to Someone Else**.
    
    ![Assign to Someone Else](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/users_subscription_management_reassign.png)
7. Enter the new signer's email address, name, and reason for changing the signing responsibility.
8. Click **ASSIGN TO SOMEONE ELSE**.
    
    Your signer receives an email with a link to complete the signing process in Docusign. When the signer completes the process, you both receive confirmation emails and your purchase is processed. For more information on what to expect and how to assign licenses to users, see [Add New Products and Licenses with the Your Account App](https://help.salesforce.com/s/articleView?id=xcloud.users_add_products_subscription_management.htm&release=264.0.0&type=5 "Purchase new products and licenses for your Salesforce org using the Your Account app. Products are pieces of Salesforce functionality, such as Sales Cloud, Sales Dialer, or extra file storage.").
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note This process is available only if your payment process isn’t a credit card.