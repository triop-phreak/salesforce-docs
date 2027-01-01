---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8f602cae8fe15d3757f55fd5e3f140243edd9fa4304e1f8fec39c7e4804beb0
title: Provide Partners Access to Partnership Details on Their Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/partner_expanded_view_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.partner_expanded_view_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da271466dcbca34c8667703882a4916dbfa2b8aa48276eac8914dfb377d246c1
description: Admins can provide partners access to a loyalty program’s Experience Cloud site so that partners can view their partnership details. Partners can view their transaction journals, partner ledgers, partner currencies, joint promotions, and products. Prepaid partners can also view the prepaid packs that they purchased.
products:
  - Loyalty Management
release: "264"
---
# Provide Partners Access to Partnership Details on Their Site

Admins can provide partners access to a loyalty program’s Experience Cloud site so that partners can view their partnership details. Partners can view their transaction journals, partner ledgers, partner currencies, joint promotions, and products. Prepaid partners can also view the prepaid packs that they purchased.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Growth or Loyalty Management - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29002e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29002e72 ">To view the Promotion Eligibility component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29002e72 ">System Administrator</td>

          </tr>
        </tbody>
      </table>

Partners can access the partnership details on your loyalty program site only if the Contact record related to the partner’s account is given the permission to view the site. Use the Experience Cloud sharing sets that Loyalty Management provides to let the Contact record view the partnership details and related records. Partners can’t view the details of the members who are part of the loyalty program, though.

If you have person account enabled in your org, you can provide the person account associated with the partner permission to view the site.

1. Set up and relate your loyalty program to an Experience Cloud site, if not done already:
    1. [Enable Digital Experiences for your org](https://help.salesforce.com/s/articleView?id=xcloud.enable_experience_cloud_site.htm&type=5&language=en_US).
    2. [Create an Experience Cloud site for your loyalty program](https://help.salesforce.com/s/articleView?id=xcloud.create_loyalty_member_portal.htm&type=5&language=en_US).
    3. [Associate the loyalty program with the site](https://help.salesforce.com/s/articleView?id=xcloud.associate_site_with_program.htm&type=5&language=en_US).
    4. [Provide partners with external profiles access to the site](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_settings.htm&type=5&language=en_US) by enabling **Allow using standard external profiles for self-registration, user creation, and login**.
2. Go to the Contact or Person Account record related to the partner’s Account record.
3. Select ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/dropdown_icon.png), and then select **Enable Customer User**.
4. Assign the user an Experience Cloud profile, such as Customer Community Plus User, so that the partner can access the site.
5. Go to the Workspace of your site.
6. Click **Administration** | **Members**.
7. Move the profile that you selected for the partner’s user to the Selected Profiles list.
8. Save your changes.

To check whether the partner can view the site, go to the Contact or Person Account record related to the partner’s account, click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/dropdown_icon.png), and then select **Log In to Experience as User**.

You see the site as seen by the partner.

#### See Also

- [Salesforce Help: Person Accounts_Salesforce Help_: Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person.htm&type=5&language=en_US)