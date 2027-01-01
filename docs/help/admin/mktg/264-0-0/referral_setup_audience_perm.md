---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b40e9c2cae4bb964f82872fb19e18a093d4bf604667b734a87d7d10358e1ab74
title: Permission to Create Target Audience for Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_setup_audience_perm.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_setup_audience_perm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b112d6b185337e517adebc603d4a14d2b86e4b9b0139af8a2add9e07925e0435
description: Use Referral Marketing to target promotions towards specific customer groups. Filter contacts in the org by using Data 360 segments or campaigns. Provide marketing managers the permission to create segments and campaigns in the org.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Permission to Create Target Audience for Promotions

Use Referral Marketing to target promotions towards specific customer groups. Filter contacts in the org by using Data 360 segments or campaigns. Provide marketing managers the permission to create segments and campaigns in the org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

## Provide Permission to Create Data 360 Segments

To create and activate segments, marketing managers need one of these permission sets:

- Data Cloud for Marketing Specialist
- Data Cloud for Marketing Manager
- Data Cloud for Marketing Admin

If you don’t have the permission to assign Data 360 permission sets, work with the Data 360 admin in your company to provide marketing managers the required permission set.

## Provide Permission to Create Campaigns and Add Campaign Members

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28478e111">Business Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28478e114">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d28478e111 ">Create a campaign</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d28478e114 ">
              <ul>
                <li>Edit access on campaigns</li>

                <li>Marketing User selected in User Details</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Business Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d28478e111 ">Add contacts as campaign members</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d28478e114 ">
              <ul>
                <li>Read access on campaigns</li>

                <li>Edit access on campaigns</li>

                <li>Marketing User selected in User Details</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

If an external system filters and groups your customers, you can help the marketing managers by adding contacts as campaign members. To add campaign members::

- Map the filtered customer group to contacts in the org
- Add the filtered contacts as members by using reports or the Data Import Wizard

#### See Also

- [_Salesforce Help_: Data 360 Standard Permission Sets](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&language=en_US)
- [_Salesforce Help_: Capture ROI with Campaigns](https://help.salesforce.com/s/articleView?id=sales.sales_core_bring_in_leads.htm&language=en_US)