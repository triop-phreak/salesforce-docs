---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79dfc9d9442a18aa958f04754e3025a15592a4f16df667119a647ce3edf0243b
title: Donor Profiles in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_manage_donor_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_manage_donor_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb19bd4efcf20083f4cabb61d075db0383e966416f92dac14ed813b415540864
description: The Donor Profile contains key information about your donors all in one place.
products:
  - Nonprofit
release: "264"
---
# Donor Profiles in Nonprofit

The Donor Profile contains key information about your donors all in one place.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14936e36">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d14936e36 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d14936e36 ">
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14936e82">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14936e85">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14936e82 ">To set up and use donor profiles:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d14936e85 ">
            <p>FundraisingAccess permission
              set</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Fundraising_User permission set
              group</p>
          </td>

        </tr>
      </tbody>
    </table>

A Donor Profile is an account page in the Fundraising Philanthropy and Partnerships app that is customized to contain pertinent financial, demographic, and relationship information on a donor or prospect. This comprehensive view helps fundraisers understand their donors. The financial and demographic information is pulled from the Contact Profile object, and the relationship information is built using an Actionable Relationship Center graph. You can customize both person accounts (for individual donors) and business accounts (for households and partners).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)

Note Person accounts were not built to work with Nonprofit Success Pack and therefore, are not supported for use with NPSP. If Person Accounts are not already enabled in your org, don't enable them. Once you turn on Person Accounts in your organization, you can't turn the feature off. See NPSP and Person Accounts in [NPSP FAQ](https://help.salesforce.com/s/articleView?id=sfdo.npsp_faq.htm&language=en_US).

- **[Design a Donor Profile](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_design_donor_profile.htm&release=264.0.0&type=5)**  
    Customize the Donor Profile to meet your needs.
- **[Use the Donor Profile](https://help.salesforce.com/s/articleView?id=sfdo.fundraising_use_the_donor_profile.htm&release=264.0.0&type=5)**  
    Efficiently and thoroughly evaluate donors' suitability for major gifts requests.