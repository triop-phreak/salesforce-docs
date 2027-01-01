---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: befcd091d41f33f4ca871268641415355f399b24640119767fe9a0c6276832d0
title: Clone Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_promotion_cloning.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_promotion_cloning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14d8aa236c305c96420cfcbf73b8b8df6b5e11b96771631aa69965024cca6fea
description: Loyalty program managers can clone their seasonal or repetitive promotions. Instead of creating a promotion from scratch, loyalty program managers can clone a similar promotion, edit the cloned promotion if necessary, and activate the new promotion. Loyalty program managers can clone promotions that are created either using the standard Promotion page layout or using the Quick Promotion guided flow.
products:
  - Loyalty Management
release: "264"
---
# Clone Promotions

Loyalty program managers can clone their seasonal or repetitive promotions. Instead of creating a promotion from scratch, loyalty program managers can clone a similar promotion, edit the cloned promotion if necessary, and activate the new promotion. Loyalty program managers can clone promotions that are created either using the standard Promotion page layout or using the Quick Promotion guided flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8528e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8528e66 ">To clone promotions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8528e66 ">
              <p>Loyalty Management permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Loyalty Programs permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

## Clone the Promotions Created from the Standard Page Layout

When you clone a promotion that's created using the standard Promotion page layout, you can choose which promotion-related records to clone.

Here are a few options to consider when you clone a promotion:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8528e124">Option</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8528e126">What It Means</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d8528e124 ">Clone the promotion's market segment</td>
              <td data-label="What It Means" class="slds-cell-wrap" style="vertical-align:top;" headers="d8528e126 ">
                <p>The new promotion targets the same set of customers as the cloned promotion.</p>
                <p>A new
                  Promotion Market Segment record is automatically created for the new promotion.
                  This record associates the new promotion with the same segment as the cloned
                  promotion.</p>
                <p style="margin-bottom:0;">This option is available only in orgs where Data Cloud is
                  enabled.</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d8528e124 ">Create engagement attributes for the promotion</td>
              <td data-label="What It Means" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d8528e126 ">
                <p>Members' progress in achieving the targets of the new promotion is
                  tracked using engagement attributes.</p>
                <p>You can either create engagement attributes for the
                  new promotion or use the same engagement attributes for the cloned promotion and the new
                  promotion.</p>
                <p>If you choose to create engagement attributes, then new Loyalty Program
                  Engagement Attribute records are created in the Draft status to track the member progress
                  for the promotion. After you activate the new promotion, activate the promotion's
                  engagement attributes as well. Also, new Loyalty Program Engagement Attribute Promotion
                  records are created to associate the promotion with the engagement attributes.</p>
                <p>If
                  you choose to reuse engagement attributes that belong to the cloned promotion, then new
                  Loyalty Program Engagement Attribute Promotion records are created to associate the new
                  promotion with the engagement attributes.</p>
                <p style="margin-bottom:0;">If you use the same engagement attribute
                  for two promotions, the engagement attributes track members' progress for both promotions.
                  You can reuse engagement attributes when the cloned promotion and the new promotion are
                  run during different periods. If period during which the cloned promotion and the new
                  promotion are active overlap, decide whether to use the same engagement attributes for
                  both promotion or to create separate engagement attributes for the new
                  promotion.</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d8528e124 ">Reuse the source promotion's engagement attributes</td>
            </tr>
            <tr class="">
              <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d8528e124 ">Clone the promotion's loyalty program partners</td>
              <td data-label="What It Means" class="slds-cell-wrap" style="vertical-align:top;" headers="d8528e126 ">
                <p>The same set of partners are collaborating with the brand for the new promotion as
                  the cloned promotion.</p>
                <p style="margin-bottom:0;">New Loyalty Program Partner Promotion records are automatically
                  created for the new promotion. Each Loyalty Program Partner Promotion record associates
                  the new promotion with a partner from the cloned promotion.</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d8528e124 ">Clone the promotion's loyalty program partner products</td>
              <td data-label="What It Means" class="slds-cell-wrap" style="vertical-align:top;" headers="d8528e126 ">
                <p>Members can use the new promotion for the same set of partner products as the cloned
                  promotion. </p>
                <p style="margin-bottom:0;">New Promotion Loyalty Partner Product records are automatically created for
                  the new promotion. Each Promotion Loyalty Partner Product record associates the new
                  promotion with a partner product from the cloned promotion.</p>
              </td>
            </tr>
            <tr class="">
              <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d8528e124 ">Clone the promotion's rules</td>
              <td data-label="What It Means" class="slds-cell-wrap" style="vertical-align:top;" headers="d8528e126 ">
                <p>The loyalty process rules that are associated with the cloned promotion are also
                  cloned and associated with the new promotion. The steps in the new promotion's rules are
                  identical to the steps in the rules of the cloned promotion. If the new promotion's
                  eligibility criteria or rewards differ from the cloned promotion, update the steps of the
                  new promotion's rules.</p>
                <p style="margin-bottom:0;">New Loyalty Process Rule records are automatically created for the
                  new promotion. The new rules are also associated with the same process as the cloned
                  rules.</p>
              </td>
            </tr>
          </tbody>
        </table>

1. From the loyalty program that contains the promotion you want to clone, open the promotion.
2. Click **Deep Clone**.
3. Update the name and duration of the new promotion if necessary.
4. Select the related records that you want to clone from the promotion.
5. Click **Clone**.
6. Activate the promotion.

A new promotion is created and the selected records are also cloned and related to the new promotion. To help you easily identify the names of the cloned rules and engagement attributes, the new rules and engagement attribute names contain the name and ID of the promotion that you cloned. You can update the names based on your requirements. The loyalty process rules that are created for the new promotion are automatically activated when the promotion is activated.

If you've created engagement attributes for the new promotion and not reused the engagement attributes of the cloned promotion, activate the new engagement attributes.

## Clone Promotions Created from the Quick Promotion Guided Flow

When you clone a promotion that's created by using the Quick Promotion guided flow, the new promotion inherits the complete configuration and related records of the promotion that you cloned.

1. From the loyalty program that contains the promotion you want to clone, open the promotion.
2. Click **Deep Clone**.
3. Update the name and duration of the new promotion if necessary.
4. Click **Clone**.
    
    A new promotion is created and is inactive.
5. Click ![Dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/dropdown_icon.png) and select **Edit**.
6. Go through the Quick Promotion guided flow to change the configuration of the promotion if necessary.
7. Save and activate the promotion.