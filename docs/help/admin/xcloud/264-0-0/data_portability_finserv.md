---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e983b2e99a9ba790a41ab1c6143e3a9df0e8972814971bd4d5b365e08312f6e
title: Data Access and Export for Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_portability_finserv.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_portability_finserv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 061240d8c65c3e156a5722046149da58e160fe9d030441b6c171d7c7c783eb4a
description: When your customers request it, prepare and pack up the data you’ve received from them to work toward complying with various data protection and privacy regulations. We give you examples of common customer requests and things to consider. That way, you can determine how best to work toward complying with the regulations that apply to your company.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Data Access and Export for Financial Services Cloud

When your customers request it, prepare and pack up the data you’ve received from them to work toward complying with various data protection and privacy regulations. We give you examples of common customer requests and things to consider. That way, you can determine how best to work toward complying with the regulations that apply to your company.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited Editions</strong></td></tr></tbody></table>

Some laws require you and your company to let customers take their data with them. We’ve listed a few of the obligations that are important to many companies collecting and processing their customers’ data.

- General Data Protection Regulation (GDPR), European Union
- Customer Contracts

If you have customers or users who want to take the data that you’ve received from them, review these common requests. We’ve provided links to the procedures related to those requests.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10753e77">Common Customer Request</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10753e80">Actions to Consider</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10753e83">Things to Consider</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d10753e77 ">My customer wants to move an investment account to another institution and take
            the associated personal data with them.</td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d10753e80 ">
            <p>Use the Data Loader export wizard to extract data from a Salesforce
              object</p>
            <p style="margin-bottom:0;">Create a report</p>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d10753e83 ">
            <p>Consider which data format best suits your customer’s needs.</p>
            <p>You can obtain
              data from reports as follows:</p>
            <ul>
              <li>Individual customer details can be obtained using a standard report on Account
                and Contact objects.</li>
              <li>Household details can be obtained using a custom report created on the Account
                Contact Relationship object.</li>
              <li>For business and personal relationships, create separate reports on the
                Account-Account Relationship and Contact-Contact Relationship objects.</li>
              <li>Activities can be obtained using a standard report.</li>
              <li>Financial Accounts can be pulled directly from Joint Owner or Primary
                Owner.</li>
              <li>Customer Alerts can be pulled from Alerts.</li>
              <li>Beneficiaries can be obtained from a standard report using Financial Account
                Role.</li>
              <li>For other financial services data, use the standard reports.</li>
            </ul>
            <p style="margin-bottom:0;">And if the customer no longer wants you to keep the personal data you’ve
              collected, you can delete it. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d10753e77 ">
            <p>My customer wants to review all account information (such as Financial Account
              Roles) on an annual basis.</p>
            <p style="margin-bottom:0;">My customer wants to review their assets and
              liabilities.</p>
          </td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d10753e80 ">
            <p>Use the Data Loader export wizard to extract data from a Salesforce
              object</p>
            <p style="margin-bottom:0;">Create a report</p>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d10753e83 ">
            <p>Consider which data format best suits your customer’s needs.</p>
            <p>You can obtain
              data from reports as follows:</p>
            <ul>
              <li>Individual customer details can be obtained using a standard report on Account
                and Contact objects.</li>
              <li>Household details can be obtained using a custom report created on the Account
                Contact Relationship object.</li>
              <li>For business and personal relationships, create separate reports on the
                Account-Account Relationship and Contact-Contact Relationship objects.</li>
              <li>Activities can be obtained using a standard report.</li>
              <li>Financial Accounts can be pulled directly from Joint Owner or Primary
                Owner.</li>
              <li>Customer Alerts can be pulled from Alerts.</li>
              <li>Beneficiaries can be obtained from a standard report using Financial Account
                Role.</li>
              <li>Assets and Liabilities can be obtained using a standard report.</li>
              <li>For other financial services data, use the standard reports.</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d10753e77 ">A lead decided to not open an account with us. They have asked for the personal
            data we collected from them.</td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d10753e80 ">
            <p>Use the Data Loader export wizard to extract data from a Salesforce
              object</p>
            <p style="margin-bottom:0;">Create a report</p>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d10753e83 ">
            <p>Consider which data format best suits your lead’s needs.</p>
            <p>You can obtain data on
              the lead using a standard report.</p>
            <p style="margin-bottom:0;">And if your lead no longer wants you to keep
              the personal data you’ve collected, you can delete it. </p>
          </td>

        </tr>
      </tbody>
    </table>