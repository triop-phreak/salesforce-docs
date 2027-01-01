---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1543a063ba3c77f3cac3cd73dfb519a1e8406abc836bfaf86555641f4814ece8
title: Add Advocates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_program_advocates.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_program_advocates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46c6c59bca5357769f80745199602807916a4bf7846c3c995bfca1317733f5fb
description: Advocates of a referral program are the customers who are willing to refer your brand to their friends. Marketing managers can either add all customers as advocates or add a select set of customers to the referral program. If the number of customers to be added is small, marketing managers can add the advocates one by one. Or, marketing managers can work with the admin to set up a process that adds all the advocates simultaneously.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Add Advocates

Advocates of a referral program are the customers who are willing to refer your brand to their friends. Marketing managers can either add all customers as advocates or add a select set of customers to the referral program. If the number of customers to be added is small, marketing managers can add the advocates one by one. Or, marketing managers can work with the admin to set up a process that adds all the advocates simultaneously.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13202e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13202e72 ">To add an advocate:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13202e72 ">
              <p>Referral Marketing permission set</p>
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

You can add contacts in the org as your program advocates. Here are some of the key fields:

- Member Type—Select Individual because referral program members are individual customers of your brand.
- Contact—Select the contact who you want to onboard as an advocate.
- Membership Number—Enter a value that uniquely identifies each advocate.
- Enrollment Date—Select the date when you onboarded the contact as an advocate.
- Active—Select the checkbox to indicate that the contact is active and can be sent referral promotions.
- Referral Code—Enter a unique referral code for the advocate. If you don’t provide a referral code, a code is automatically generated.
    
    Referral code is the code that the referred friends use to sign up with the brand. And the referral code ties a referral back to the advocate.

- Add one advocate at a time:
    1. On the referral program, click **Advocates**.
    2. On the Advocates related list, click **New**.
    3. Enter the details of the advocate.
    4. Save your changes.
- Add multiple advocates by using one of these options with the help of admins: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d13202e174-option" id="d13202e178">Flows</th>

            <td style="vertical-align:top;" headers="d13202e174-desc d13202e178">
              <p>Admins can create a flow to filter the contacts to be added as advocates and to create
                Loyalty Program Member records for the advocates.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d13202e174-option" id="d13202e190">Data Loader</th>

            <td style="vertical-align:top;" headers="d13202e174-desc d13202e190">
              <p>Admins can create a CSV file with the details of the advocates and import the advocate
                data. Ensure that the advocate data in the file is related to a contact in the org.</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d13202e174-option" id="d13202e202">Bulk API</th>

            <td style="vertical-align:top;" headers="d13202e174-desc d13202e202">
              <p>Admins can run an asynchronous Bulk API request to add Loyalty Program Member records for
                the advocates.</p>
            </td>

          </tr>
        </tbody></table>

#### See Also

- [_Salesforce Help_: Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&language=en_US)
- [_Data Loader Guide_: Data Loader](https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/data_loader_intro.htm)
- [_Bulk API 2.0 and Bulk API Developer Guide_: Bulk API](https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/api_asynch_introduction_bulk_api.htm)