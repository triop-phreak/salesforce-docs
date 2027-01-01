---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72e4bc2876479a4d9aa44cbee4a9af494c70a8015d3b43e5b9e0dfaf5b0b09bf
title: Add Advocates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/b2b_referral_add_advocate.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.b2b_referral_add_advocate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1894c6fe73b9258f2e3f68efe587cb463749d7705a9c1058dbef950abbfab1f0
description: Advocates of a referral program are the partners who are willing to refer your brand to another businesses. Channel managers can either add all partners as advocates or add a select set of partners to the referral program. If the number of partners to be added is small, partner managers can add the advocates one by one. Or, they can work with the admin to set up a process that adds all the advocates simultaneously.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Add Advocates

Advocates of a referral program are the partners who are willing to refer your brand to another businesses. Channel managers can either add all partners as advocates or add a select set of partners to the referral program. If the number of partners to be added is small, partner managers can add the advocates one by one. Or, they can work with the admin to set up a process that adds all the advocates simultaneously.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong>&nbsp;Editions with Partner Ecosystem Management - Members or Partner Ecosystem Management - Login. <a href="https://help.salesforce.com/s/articleView?id=sales.b2b_referral_prm.htm&amp;language=en_US" target="_blank">Learn more about Referral Marketing with Partner Ecosystem management.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24372e91">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24372e91 ">To add an advocate:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24372e91 ">
              <p>Manage B2B Referrals permission set</p>
              <p>AND</p>
              <p>Edit permission on:</p>
              <ul>
                <li>Loyalty Program</li>

                <li>Loyalty Program Member</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

You can add business accounts in the org as your program advocates. Here are some of the key fields:

- Member Type—Select Business Accounts because referral program members are business partners of your company.
- Account—Select the account who you want to onboard as an advocate.
- Membership Number—Enter a value that uniquely identifies each advocate.
- Enrollment Date—Select the date when you onboarded the contact as an advocate.
- Active—Select the checkbox to indicate that the contact is active and can be sent referral promotions.
- Referral Code—Enter a unique referral code for the advocate. If you don’t provide a referral code, a code is automatically generated.
    
    Referral code is the code that the referred parties use to sign up with the brand. And the referral code ties a referral back to the advocate.

Add one advocate at a time:

1. On the referral program, click **Advocates**.
2. On the Advocates related list, click **New**.
3. Enter the details of the advocate.
4. Save your changes.