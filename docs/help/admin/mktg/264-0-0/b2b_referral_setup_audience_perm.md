---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 379acc76bb63d1f620178e36db5aa168dbe553633654923cd61b1aaab7715639
title: Permission to Create Target Audience for Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/b2b_referral_setup_audience_perm.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.b2b_referral_setup_audience_perm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 780e71f261bd8e4a210535605c850a7adae20728b8ec1735f5e3c5d258b79eb9
description: Use B2B Referral Management to target promotions towards all partners or specific partner groups. Filter accounts in the org by selecting all advocates or campaign that consists of the accounts you want to target. Provide channel managers the permission to create campaigns in the org.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Permission to Create Target Audience for Promotions

Use B2B Referral Management to target promotions towards all partners or specific partner groups. Filter accounts in the org by selecting all advocates or campaign that consists of the accounts you want to target. Provide channel managers the permission to create campaigns in the org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong>&nbsp;Editions with Partner Ecosystem Management - Members or Partner Ecosystem Management - Login. <a href="https://help.salesforce.com/s/articleView?id=sales.b2b_referral_prm.htm&amp;language=en_US" target="_blank">Learn more about Referral Marketing with Partner Ecosystem management.</a></td></tr></tbody></table>

## Provide Permission to Create Campaigns and Add Campaign Members

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10897e93">Business Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10897e96">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d10897e93 ">Create a campaign</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d10897e96 ">
              <ul>
                <li>Edit access on campaigns</li>

                <li>Marketing User selected in User Details</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d10897e93 ">Add accounts as campaign members</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d10897e96 ">
              <ul>
                <li>Read access on campaigns</li>

                <li>Edit access on campaigns</li>

                <li>Marketing User selected in User Details</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

If an external system filters and groups your partners, you can help the channel managers by adding accounts as campaign members. To add campaign members:

- Map the filtered partner group to accounts in the org.
- Add the filtered accounts as members by using reports or the Data Import Wizard.