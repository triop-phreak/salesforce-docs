---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a388a6dc3b83a97bfc1acb11f4ab7a5bc4bc1bb3235010d3710c1805311fd454
title: Customize Campaign Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_customize_types_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_customize_types_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e098a165bcd374ad5558360479d8e6845697d8321a4d5a6329f1e3e8c0f8315
description: The Type field on your campaign indicates the general method or channel for your campaigns, such as Direct Mail or Referral Program. To organize the types of campaigns that your business runs, customize the picklist for this field. When marketers monitor campaign performance, they can use the Type field to see how specific campaign types are performing against others.
products:
  - Sales Cloud
release: "264"
---
# Customize Campaign Types

The Type field on your campaign indicates the general method or channel for your campaigns, such as Direct Mail or Referral Program. To organize the types of campaigns that your business runs, customize the picklist for this field. When marketers monitor campaign performance, they can use the Type field to see how specific campaign types are performing against others.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75863e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75863e78 ">To view campaigns:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75863e78 ">Read on campaigns</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75863e78 ">To customize member status values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75863e78 ">
              <p>Edit on campaigns</p>
              <p>AND</p>
              <p style="margin-bottom:0;"><strong class="uicontrol">Marketing User</strong> selected in User Detail</p>
            </td>

          </tr>
        </tbody>
      </table>

The default values on the Type field are Advertising, Direct Mail, Email, Telemarketing, Banner Ads, Seminar/Conference, Public Relations, Partners, Referral Program, and Other.

You can also create dependent picklists to define subcategories of your campaigns. When you customize the Type picklist values, try to use 10 or fewer values.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note

The Record type field makes certain picklist values available only to certain user groups. If you plan to manage picklist access with record types, set up the record types before your other picklist values.

Check out Salesforce Help: [Tailor Business Processes to Different Users Using Record Types](https://help.salesforce.com/articleView?id=platform.customize_recordtype.htm&type=5&language=en_US)

1. From Setup, open Object Manager, and in the Quick Find box, enter Campaign.
    
    If you’re using Salesforce Classic, open Setup, and in the Quick Find box, enter Campaign.
2. Select **Campaign**, and click **Fields & Relationships**.
3. Find and select **Type**.
4. Edit the picklist values or add a picklist value.
5. To create a dependent type, click **New** under Field Dependencies.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_example.png)

Example Ami’s company places ads in many places. She uses the default picklist value Advertising and then creates a dependent picklist. The dependent picklist includes Billboards, Transit, Print, and Digital. She’s also considering adding a second dependent picklist under Digital to track efforts on social media versus traditional websites.

- **[Customize Campaign Types in Lightning Experience](https://help.salesforce.com/s/articleView?id=sales.campaigns_customize_types_lex.htm&release=264.0.0&type=5)**  
    For your campaigns, you can set up campaign types to categorize the kinds of campaigns your business runs.
- **[Customize Campaign Types in Salesforce Classic](https://help.salesforce.com/s/articleView?id=sales.campaigns_customize_types_classic.htm&release=264.0.0&type=5)**  
    For your campaigns, you can set up campaign types to categorize the kinds of campaigns your business runs.

#### See Also

- [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&type=5&language=en_US)