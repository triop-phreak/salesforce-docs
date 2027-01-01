---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01b86e6402542bf82587fe51d299684cd15f67c00b5ad27d363fbac0ea44963d
title: Define Promotion Eligibility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_design_promotion_wizard_step_two.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_design_promotion_wizard_step_two.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92c0c3ae0c9ec9f053f45338755b888f0b5235bd27ae34b262be0f6af53b3663
description: On the Define Promotion Eligibility step in the Quick Promotion guided flow, marketing managers decide the products, channels, customer groups, and customer events that are eligible for the promotion. Marketing managers also decide whether customers must sign up for the promotion before they can use it. They can also choose to add coupons to the promotion.
products:
  - Marketing
release: "264"
---
# Define Promotion Eligibility

On the Define Promotion Eligibility step in the Quick Promotion guided flow, marketing managers decide the products, channels, customer groups, and customer events that are eligible for the promotion. Marketing managers also decide whether customers must sign up for the promotion before they can use it. They can also choose to add coupons to the promotion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

![Define Promotion Eligibility step in the Quick Promotion wizard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/real_time_offer_management/images/global_promotions_management/global_promotions_management_wizard_step_two_update.png)

## Eligible Products or Categories (1)

Marketing managers can decide the products or product categories that are eligible for the promotion. They can select a promotion’s products or categories from these options.

  
| Option | What Marketing Managers Can Select | What Happens in the Next Steps |
| --- | --- | --- |
| Products and categories | Marketing managers can select the products and categories eligible for the promotion. The first 2,000 products are visible here for selection. | If the marketing manager selects products and categories, then they can’t select the Accrual Events template on the Select Promotion Template step. |
| Partner products form loyalty program | Marketing managers can select the partner products of the promotion’s loyalty program that are eligible for the promotion. | If the marketing manager selects partner products, then they can’t select the pricing templates on the Select Promotion Template step. |

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_tip.png)

Tip If you can’t find a product or category, work with the person who manages the company’s products in the org to add the products or categories. If partner products are missing, work with the loyalty program manager to add the missing products as loyalty partner products.

If the marketing manager doesn’t select the eligible products and categories, the products or categories aren't available for selection in promotion rules. To easily identify the products that you’re looking for, search using their SKU or code.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_note.png)

Note You can't search for products using code and SKU if Product Catalog Management is enabled in the org.

## Eligible Channels (2)

Marketing managers can choose the channels that customers must shop from to be eligible for the promotion. Marketing managers can select multiple channels for the promotion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2538e158">Channel Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2538e161">what Can Be Selected</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Channel Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e158 ">Online</td>

            <td data-label="what Can Be Selected" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e161 ">
              <p>Marketing managers can select one or more of these online channels.</p>
              <ul>
                <li>Web</li>

                <li>Mobile</li>

                <li>App</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Channel Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e158 ">Offline</td>

            <td data-label="what Can Be Selected" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e161 ">Marketing managers can select the retail stores or retail store groups that
              they want to run the promotion for.</td>

          </tr>
          <tr class="">
            <td data-label="Channel Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e158 ">Social</td>

            <td data-label="what Can Be Selected" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e161 ">
              <p>Marketing managers can select one of these social channels.</p>
              <ul>
                <li>Facebook</li>

                <li>WhatsApp</li>

                <li>Instagram</li>

                <li>Twitter</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_tip.png)

Tip If you can’t find a specific store or store group, work with the person who manages the company’s stores in the org to add the stores and store groups. For more online and social channels, create an Engagement Channel Type record for each new channel and select the Delivery value that corresponds to that channel's type. The Delivery field isn't available on the standard page layout of Engagement Channel Type and admins must add the field to the page layout.

If the marketing manager doesn’t select an eligible channel, then all channels are considered as eligible channels of the promotion.

## Eligible Customer Groups (3)

Marketing managers can select the target audience of the promotion. Customers who are part of the target audience receive the promotion launch email and are the only people who are eligible to use the promotion.

Marketing managers can decide the target audience for promotions in these ways.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2538e255">Audience Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2538e258">When the Audience Type is Available</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2538e261">What Marketing Managers Can Select</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Audience Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e255 ">All loyalty members</td>

            <td data-label="When the Audience Type is Available" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d2538e258 ">These audience types are available only when the promotion
              belongs to a loyalty program</td>

            <td data-label="What Marketing Managers Can Select" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e261 ">The marketing manager isn't required to select any other option. When they
              select All loyalty members as the audience type, all members of the promotion’s
              loyalty program are eligible for the promotion.</td>

          </tr>
          <tr class="">
            <td data-label="Audience Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e255 ">Loyalty tier members</td>

            <td data-label="What Marketing Managers Can Select" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e261 ">The marketing manager must select the tiers of the promotion’s loyalty program
              whose members are eligible for the promotion.</td>

          </tr>
          <tr class="">
            <td data-label="Audience Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e255 ">Campaign members</td>

            <td data-label="When the Audience Type is Available" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d2538e258 ">These audience types are available for promotions that belong to
              a loyalty program and for promotions that run outside the loyalty program.</td>

            <td data-label="What Marketing Managers Can Select" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e261 ">
              <p>The marketing manager must select a campaign whose members are eligible for the
                promotion.</p>
              <p>To make sure that a customer or loyalty program member is part of a
                campaign, the customer or loyalty program member’s Contact record must be a member
                of the campaign.To learn how to add contacts to a campaign, see <a href="https://help.salesforce.com/s/articleView?id=sales.campaigns_members_adding_parent.htm&amp;type=5&amp;language=en_US" target="_blank">Add Campaign Members</a>.</p>
              <p style="margin-bottom:0;">If your
                company uses person accounts to manage customers, ensure that the campaign's
                members are the contacts associated with the eligible person accounts.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Audience Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e255 ">Segment members</td>

            <td data-label="What Marketing Managers Can Select" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e261 ">
              <p>The marketing manager must select the Data Cloud segments whose audience is
                eligible for the promotion.</p>
              <p style="margin-bottom:0;">To select a Data Cloud segment, the org must have Data
                Cloud enabled.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_tip.png)

Tip If you can’t find a specific tier, campaign, or Data Cloud segment, ask your Salesforce admin to provide you with the object permissions to select the target audience.

If you don’t select an eligible customer group, then all contacts are considered eligible for the promotion.

## Eligible Events (4)

If the company wants customers to use the promotion on special occasions, the marketing manager can select the occasion that customers are eligible to use the promotion on.

Here’s the list of events that you can create promotions for.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2538e359">Event Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2538e362">Event Period</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2538e365">How It Works</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2538e368">How The Date is Found</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Event Type" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d2538e359 ">Customer’s birthday</td>

            <td data-label="Event Period" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e362 ">Birthday</td>

            <td data-label="How It Works" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e365 ">Customers can use the promotion on their birthday. If the customer’s birthday
              is on Feb 29, then the customer can use the promotion on February 29 of leap years
              and on March 1 of non-leap years.</td>

            <td data-label="How The Date is Found" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d2538e368 ">You can find the birthday from the customer’s Contact
              record.</td>

          </tr>
          <tr class="">
            <td data-label="Event Period" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e362 ">Birthday Week</td>

            <td data-label="How It Works" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e365 ">Customers can use the promotion during their birthday week. The birthday week
              is from Sunday through Saturday of the week that the customer’s birthday falls
              in.</td>

          </tr>
          <tr class="">
            <td data-label="Event Period" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e362 ">Birthday Month</td>

            <td data-label="How It Works" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e365 ">Customers can use the promotion during their birthday month. The birthday month
              is the month that the customer’s birthday falls in.</td>

          </tr>
          <tr class="">
            <td data-label="Event Type" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d2538e359 ">Member’s birthday</td>

            <td data-label="Event Period" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e362 ">Birthday</td>

            <td data-label="How It Works" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e365 ">This event is available only for the promotions that belong to a loyalty
              program. Members of the promotion’s loyalty program can use the promotion on their
              birthday. If the member's birthday is on Feb 29, then the member can use the
              promotion on February 29 of leap years and on March 1 of non-leap years.</td>

            <td data-label="How The Date is Found" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d2538e368 ">You can find the birthday from the member’s Contact
              record.</td>

          </tr>
          <tr class="">
            <td data-label="Event Period" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e362 ">Birthday Week</td>

            <td data-label="How It Works" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e365 ">This event is available only for the promotions that belong to a loyalty
              program. Members of the promotion’s loyalty program can use the promotion during
              their birthday week. The birthday week is from Sunday through Saturday of the week
              that the member’s birthday falls in.</td>

          </tr>
          <tr class="">
            <td data-label="Event Period" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e362 ">Birthday Month</td>

            <td data-label="How It Works" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e365 ">This event is available only for the promotions that belong to a loyalty
              program. Members of the promotion’s loyalty program can use the promotion during
              their birthday month. The birthday month is the month that the member’s birthday
              falls in. </td>

          </tr>
          <tr class="">
            <td data-label="Event Type" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d2538e359 ">Member’s membership anniversary</td>

            <td data-label="Event Period" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e362 ">Anniversary Day</td>

            <td data-label="How It Works" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e365 ">This event is available only for the promotions that belong to a loyalty
              program. Members of the promotion’s loyalty program can use the promotion on their
              membership anniversary day. If the membership anniversary is on Feb 29, then the
              member can use the promotion on February 29 of leap years and on March 1 of non-leap
              years.</td>

            <td data-label="How The Date is Found" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d2538e368 ">You can find the membership anniversary date from the enrollment
              date that’s specified in the member’s Loyalty Program Member record.</td>

          </tr>
          <tr class="">
            <td data-label="Event Period" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e362 ">Anniversary Week</td>

            <td data-label="How It Works" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e365 ">This event is available only for the promotions that belong to a loyalty
              program. Members of the promotion’s loyalty program can use the promotion during
              their membership anniversary week. The membership anniversary week is from Sunday
              through Saturday of the week that the membership anniversary falls in.</td>

          </tr>
          <tr class="">
            <td data-label="Event Period" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e362 ">Anniversary Month</td>

            <td data-label="How It Works" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e365 ">This event is available only for the promotions that belong to a loyalty
              program. Members of the promotion’s loyalty program can use the promotion during
              their membership anniversary month. The membership anniversary month is the month
              that the membership anniversary falls in. </td>

          </tr>
        </tbody>
      </table>

If you don’t select an event, the customers or members can use the promotion any day between the promotion’s start and end dates.

## Enrollment Requirement (5)

Marketing managers can decide whether a customer must enroll in a promotion before they can receive its benefits. They can also define the window during which customers can enroll. If a promotion doesn’t have a specified enrollment period, they can select the promotion start date as the enrollment start date and leave the enrollment end date blank.

## Coupons (6)

Companies can offer customers the flexibility to choose their preferred promotions by adding coupons to promotions.

These are the key reasons to use coupons in your promotions:

 
| use case | Example |
| --- | --- |
| Cost-efficient promotions | A sales rep can choose to apply a promotion to a cart based on whether the customer requires it or not. |
| Branded promotions | Cloud Kicks partners with NTO to offer a personalized coupon named “CloudKicksNTO20”. Customers who purchase a Cloud Kicks product receive a 20% discount on NTO products. |

A promotion can include multiple coupons. You can configure coupons in these ways depending on your promotional requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2538e564">Business Requirements</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2538e567">How To Achieve It</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2538e570">Customer Experience</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Business Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e564 ">The promotion has one coupon for all customers</td>

            <td data-label="How To Achieve It" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e567 ">Add only one coupon to the promotion. </td>

            <td data-label="Customer Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e570 ">To apply the promotion, all customers use the same coupon code.</td>

          </tr>
          <tr class="">
            <td data-label="Business Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e564 ">The promotion has multiple coupons for different periods with individual usage
              limits</td>

            <td data-label="How To Achieve It" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e567 ">
              <p>Add unique coupons for each period.</p>
              <p style="margin-bottom:0;">Multiple coupon codes ensure that
                customers can't use the same coupon code for an extended duration.</p>
            </td>

            <td data-label="Customer Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e570 ">To apply the promotion, customers must use the promotion coupon active for
              their activity date.</td>

          </tr>
          <tr class="">
            <td data-label="Business Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e564 ">The promotion provides unique coupons for each eligible customer</td>

            <td data-label="How To Achieve It" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e567 ">
              <p>Add unique coupons for each customer with overlapping start and end
                dates.</p>
              <p style="margin-bottom:0;">You can set up a custom process to inform customers about their
                coupon.</p>
            </td>

            <td data-label="Customer Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d2538e570 ">To apply the promotion, customers must use their own coupon code.</td>

          </tr>
        </tbody>
      </table>

When adding a coupon, the marketing manager must specify these details about each coupon:

- A unique code for each coupon.
- A limit for the number of times all eligible customers can use the coupon. The maximum limit is 1000 times per promotion.
- A limit for the number of times each eligible customer can use the coupon. The maximum limit is 1000 times per buyer.
- The start and end dates between which the coupon is available for the customers to use.
- The status of the coupon.
    
    Customers can only use the coupon when its status is active.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_note.png)

Note If either the promotion's limit or the promotion's coupon limit is reached, customers can no longer use the promotion.