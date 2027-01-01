---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5dcde2a80b78bb56d65db2c9ba756e2a06a17aafad87d4c4d6291b12e089e031
title: Associate Engagement Attributes with Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/engagement_attribute_promotion.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.engagement_attribute_promotion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98a814363c0b42d12ba891fc68abfea66c4160a5226d210b1743a1670fb8d004
description: You can create engagement attributes that track member engagement for a specific promotion. For example, you can create an engagement attribute that tracks the number of items that members purchased during a promotion that runs every year on Cyber Monday.
products:
  - Loyalty Management
release: "264"
---
# Associate Engagement Attributes with Promotions

You can create engagement attributes that track member engagement for a specific promotion. For example, you can create an engagement attribute that tracks the number of items that members purchased during a promotion that runs every year on Cyber Monday.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42552e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42552e72 ">To associate an engagement attribute with a promotion:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42552e72 ">Loyalty Management</td>

          </tr>
        </tbody>
      </table>

If you create engagement attributes for promotions, you can design loyalty program process rules that only update the members' progress during the promotion period. An engagement attribute can be associated with only one promotion and can't be used to track member engagement for two or more promotions.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_important.png)

Important An engagement attribute can only be associated with one promotion.

1. On the Loyalty Program tab of the Loyalty Management app, select the program that contains your engagement attribute and promotion.
2. Click **Loyalty Experiences**.
3. From the Promotions related list, open the promotion to which you want to associate an engagement attribute.
4. Click **Related**.
5. On the Loyalty Program Engagement Attribute Promotions related list, click **New**.
6. Select the engagement attribute that you want to associate with the promotion.
7. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example An engagement attribute named Items Purchased during Cyber Monday is associated with a promotion that runs on Cyber Monday every year. The engagement attribute doesn't have an end date. The members' progress for the engagement attribute is updated by using a rule that's associated with the Cyber Monday promotion. The members' progress is only updated during Cyber Monday and are rewarded when they achieve the engagement attribute's target.

When using rules to update the members' progress for an engagement attribute, ensure that the promotion associated with the rule and the engagement attribute match. If the promotion associated with the rule and the engagement attribute don't match, the rule doesn't process the input data.