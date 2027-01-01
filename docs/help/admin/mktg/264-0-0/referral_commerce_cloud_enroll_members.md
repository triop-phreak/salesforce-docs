---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 052143ad21ec7d1adf7a3901e61d132ea5bf25843afceb02e71ebf01734fc1ed
title: Customer Enrollment into Referral Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_commerce_cloud_enroll_members.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_commerce_cloud_enroll_members.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 932040b63701824ed11028ef2f96b7c2960c0fd91a1e2619e7b015f84b617f3b
description: New and existing customers of your B2C Commerce site can join the referral program. Customers new to your site can join the referral program when creating an account on the site. Existing customers can join the referral program from their My Account page. Customers can review the terms and conditions of the referral program before joining the referral program.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Customer Enrollment into Referral Program

New and existing customers of your B2C Commerce site can join the referral program. Customers new to your site can join the referral program when creating an account on the site. Existing customers can join the referral program from their My Account page. Customers can review the terms and conditions of the referral program before joining the referral program.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip Admins of your B2C Commerce site can modify the terms and conditions of the referral program based on the requirements of your company.

After a customer joins the referral program, an email is sent informing that their account was edited. Admins of your site can configure the email to provide referral program membership details of the member in the email.

## How Does Enrollment Work?

When a new or existing customer joins your referral program, these automated processes are run:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16037e84">Sequence</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d16037e87">Process</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d16037e84 ">1</td>

            <td data-label="Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d16037e87 ">
              <p>The Referral Marketing B2C Commerce: Create or Update Member's Contact Record flow is
                run in your Salesforce org. The flow checks if a Contact record exists in the org for the
                member. If a record doesn't exist, the flow creates a Contact record for the member and
                either creates or assigns an Account record to the member’s Contact record. If a Contact
                record exists for the member, the member’s Contact record is updated with the member’s
                details.</p>
              <p style="margin-bottom:0;">After identifying or creating a Contact record for the member, the flow checks
                if the member already has a Referral Program Member record. If a record doesn't exist, a
                new Referral Program Member record is created for the member. If a Referral Program Member
                record exists, the member’s details are updated in the Referral Program Member
                record.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d16037e84 ">2</td>

            <td data-label="Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d16037e87 ">The Referral Marketing B2C Commerce: Create Transaction Journals on Member Enrolment
              flow is run to create an Enrollment type Transaction Journal record for the member and runs
              the B2CReferralCreditPoints Apex class to credit 50 points to the member. </td>

          </tr>
          <tr class="">
            <td data-label="Sequence" class="slds-cell-wrap" style="vertical-align:top;" headers="d16037e84 ">3</td>

            <td data-label="Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d16037e87 ">
              <p>These Referral Program Member record details are added to the customer's record in
                Business Manager:</p>
              <ul>
                <li>Status of the membership</li>
                <li>ID of the customer's Referral Program Member record</li>
                <li>Referral program membership number</li>
                <li>Name of the customer's referral program</li>
                <li>ID of the customer's Referral Program record</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>