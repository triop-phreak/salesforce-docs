---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f00386803e2015dc3d8dd234d7ac83649a91253c1453824d9eaf17bdbb1ecf2a
title: View Member Information from Any Salesforce Application
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_member_profile_cards.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_member_profile_cards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83b3048830f4dc024c721e65f22bd9f138ffade66c92d32d808aadb694a84a0f
description: Use Loyalty Member Profile component to display loyalty member information on the Contact or Account records. Or use them on any other records that have a lookup relationship with the Contact or the Account object, for example, Case records.
products:
  - Loyalty Management
release: "264"
---
# View Member Information from Any Salesforce Application

Use Loyalty Member Profile component to display loyalty member information on the Contact or Account records. Or use them on any other records that have a lookup relationship with the Contact or the Account object, for example, Case records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36845e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36845e66 ">To create member cards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36845e66 ">
              <p>Loyalty Management</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Loyalty Member Profile component provide details about a member’s loyalty program, membership status and tier, loyalty currency balance, membership benefits, promotions, vouchers, transactions, and other related lists. The details displayed in the card are derived from the primary loyalty program, primary tier, and primary currency. Apart from the information that's displayed on the component by default, you can't make changes in the Lightning App Builder to display information like membership expiration date.

Before you add the card, ensure that users who view the card have View access on these objects:

- Account
- Contact
- Loyalty Program
- Loyalty Program Currency
- Loyalty Tier Group
- Loyalty Program Member
- Loyalty Member Currency
- Loyalty Member Tier

1. To add a member profile card, click the ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/gear_icon.png) icon on the record page of the Contact or Account object, or any other object that has a lookup on the Contact or Account objects.
2. Click **Edit Page**. The record home page for the selected object appears.
3. Drag the Loyalty Member Profile card from the Components list on the left pane into one of the regions on the page layout. The Loyalty Member Profile card configuration pane appears on the extreme right of the screen.
4. In the Contact or Account field, select the prepopulated **Use this Contact** picklist value. For all objects other than Account and Contact, select the field that points to the Contact or Account object.
5. Optionally, update the related lists by clicking **Select** under Related Lists. From the Available window, select the related lists that you want to include, and then move them to the Selected window.
6. To display the members' list of promotions, select **Show promotion eligibility**.
    
    The component displays the list of promotions that members are enrolled in, can enroll in, and aren't eligible for.
7. To display records that are related to members, select **Show Loyalty member-related details**.
    
    The component displays information about the member's points, current tier, transactions, assigned benefits, promotions, badges, and vouchers.
8. Save and activate the updated record home.