---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c718bb3c8b523eee5dadc14715832185782ff0b133a14964144e5b7b2cb8100c
title: Show the Promotion Eligibility Component on Contact and Account Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/member_promotion_eligibility_contact_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.member_promotion_eligibility_contact_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5419df667f1cf55f749e3f93d9501be37e9f8c3d73658f2a178a093f34f0e652
description: The Promotion Eligibility component is embedded in the Loyalty Member Profile component that can be added on Contact and Account records. Admins can turn on the visibility of the Promotion Eligibility component within the Loyalty Member Profile component. By using the component, customer service reps can view a member’s promotion eligibility on Contact and Account records and avoid navigating to the member’s Loyalty Program Member record.
products:
  - Loyalty Management
release: "264"
---
# Show the Promotion Eligibility Component on Contact and Account Records

The Promotion Eligibility component is embedded in the Loyalty Member Profile component that can be added on Contact and Account records. Admins can turn on the visibility of the Promotion Eligibility component within the Loyalty Member Profile component. By using the component, customer service reps can view a member’s promotion eligibility on Contact and Account records and avoid navigating to the member’s Loyalty Program Member record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Growth or Loyalty Management - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28414e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28414e72 ">To change settings of Lightning App Builder components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28414e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

An Individual type member’s promotion eligibility can be viewed on the Contact record associated with the member. For Corporate type members, the promotion eligibility can be viewed on the Account record associated with the member.

1. On a Contact or Account record, click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/gear_icon.png), and then select **Edit Page**.
2. Drag the Loyalty Member Profile component onto the canvas.
3. On the component setting, select **Show promotion eligibility**.
4. Save and activate your changes.

The Promotion Eligibility component is now visible within the Loyalty Member Profile component on Contact and Account records.