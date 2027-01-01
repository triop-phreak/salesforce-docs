---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bdeb1d024c208545364fdf8740a6d9c5795ccf4584e49ef38af4235ccf6f343d
title: Create Soft Credits for Household Members Automatically in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_auto_create_household_soft_credits.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_auto_create_household_soft_credits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f44e5fb7f2ccc185157deec4f65634d8ca9934e388db2f5ecd12bea79757fed
description: Give every eligible household member credit when a household donor gives by automatically creating gift soft credits.
products:
  - Nonprofit
release: "264"
---
# Create Soft Credits for Household Members Automatically in Nonprofit

Give every eligible household member credit when a household donor gives by automatically creating gift soft credits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8714e41">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d8714e41 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d8714e41 ">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions with Nonprofit Cloud
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8714e87">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8714e90">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8714e87 ">To turn on automatic household soft credits:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d8714e90 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Fundraising_Admin permission set group</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin:

- [Turn on Group Membership](https://help.salesforce.com/s/articleView?id=ind.group_membership_set_up.htm&language=en_US).
- In Setup, under Account Settings, select **Allow users to relate a contact to multiple accounts**.
- Make sure that each household account has a party relationship group with the type Household.
- Make sure that each household member has an active account contact relationship included in the group.

Create a gift transaction by using Gift Entry, gift commitment processing, or the Business Process API. Salesforce then creates a gift soft credit for each eligible household member. Each soft credit is for 100% of the gift amount, in the currency of the gift transaction. Salesforce assigns the role that you select in Setup.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)

Note Salesforce doesn't create soft credits for gift transactions that users create manually.

1. From Setup, in the Quick Find box, enter Soft Credits, and then select **Soft Credits**.
2. Turn on **Automatic Household Soft Credits**.
3. Under Default Soft Credit Role, for **Role**, select the role that Salesforce assigns to household members.
4. **Optional:** To exclude household members from receiving soft credits, enter an exclusion formula.
    1. In **Exclusion Formula**, enter a formula that returns true for members to exclude.
        
        For example, to exclude household members who are younger than 18, enter {Account.Age\_\_pc} < 18. Or to exclude deceased members enter ISBLANK({Account.PersonDeceasedDate}) == "false".
    2. To check the formula, select **Validate Syntax**.
5. Save your changes.
    
    Gift Entry, gift commitment processing, and the Business Process API all create gift transactions. When they do, Salesforce creates a gift soft credit for each eligible household member.

To change the role or amount for a specific gift, edit the soft credits in the Soft Credit window in Gift Entry. Manually added soft credits stay in place when Salesforce adds household member soft credits.

SEE ALSO

- [Credit Influence on a Gift Transaction](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_add_soft_credit_to_gift_transaction.htm&release=264.0.0&type=5 "Recognize constituents other than the donors for their help in bringing in the donors' gifts with gift soft credit. For example, track an influencer of the donation by adding this soft credit to the donor's gift transaction. You can also recognize tribute honorees as soft credit recipients.")

- **[Considerations for Automatic Household Soft Credits in Nonprofit](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_considerations_auto_household_soft_credits.htm&release=264.0.0&type=5)**  
    Before you turn on automatic household soft credits, review how Salesforce creates, preserves, and updates soft credits for household members.