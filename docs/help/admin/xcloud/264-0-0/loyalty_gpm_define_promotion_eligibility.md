---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e40d2b385a9f9b93649fd5f4accc3beca74e76c5bac2374da67b63b89facf67
title: "Define Promotion Eligibility: Loyalty Management Considerations"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_gpm_define_promotion_eligibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_gpm_define_promotion_eligibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9f395c3b604bc4ae421d49aebfa28888b877a23aa2d0fac315c05c4e5607f9b
description: On the Define Promotion Eligibility step in the Quick Promotion guided flow, marketing managers decide the products, channels, customer groups, and customer events that are eligible for the promotion. For loyalty promotions, you have additional options in the various sections of this step.
products:
  - Loyalty Management
release: "264"
---
# Define Promotion Eligibility: Loyalty Management Considerations

On the Define Promotion Eligibility step in the Quick Promotion guided flow, marketing managers decide the products, channels, customer groups, and customer events that are eligible for the promotion. For loyalty promotions, you have additional options in the various sections of this step.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

## Eligible Products or Categories

Marketing managers can decide the products or product categories that are eligible for the promotion. For loyalty promotions, you can select this addition option.

  
| Option | What Marketing Managers Can Select | What Happens in the Next Steps |
| --- | --- | --- |
| Partner products form loyalty program | Marketing managers can select the partner products of the promotion’s loyalty program that are eligible for the promotion. | If the marketing manager selects partner products, then they can’t select the pricing templates on the Select Promotion Template step. |

## Eligible Customer Groups

Marketing managers can select the target audience of the promotion. Customers who are part of the target audience receive the promotion launch email and are the only people who are eligible to use the promotion.

For loyalty promotions, you can decide the target audience for promotions in these additional ways.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23643e129">Audience Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23643e132">When the Audience Type is Available</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23643e135">What Marketing Managers Can Select</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Audience Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d23643e129 ">All loyalty members</td>

            <td data-label="When the Audience Type is Available" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d23643e132 ">These audience types are available only when the promotion belongs
              to a loyalty program</td>

            <td data-label="What Marketing Managers Can Select" class="slds-cell-wrap" style="vertical-align:top;" headers="d23643e135 ">The marketing manager isn't required to select any other option. When they
              select All loyalty members as the audience type, all members of the promotion’s
              loyalty program are eligible for the promotion.</td>

          </tr>
          <tr class="">
            <td data-label="Audience Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d23643e129 ">Loyalty tier members</td>

            <td data-label="What Marketing Managers Can Select" class="slds-cell-wrap" style="vertical-align:top;" headers="d23643e135 ">The marketing manager must select the tiers of the promotion’s loyalty program
              whose members are eligible for the promotion.</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_important.png)

Important When the promotion uses Predictive AI Model as the personalization source, you must select Segment members.

## Eligible Events

If the company wants customers to use the promotion on special occasions, the marketing manager can select the occasion that customers are eligible to use the promotion on. For loyalty promotions, you can select these additional event types.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23643e194">Event Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23643e197">Event Period</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23643e200">How It Works</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23643e203">How The Date is Found</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Event Type" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d23643e194 ">Member’s birthday</td>

            <td data-label="Event Period" class="slds-cell-wrap" style="vertical-align:top;" headers="d23643e197 ">Birthday</td>

            <td data-label="How It Works" class="slds-cell-wrap" style="vertical-align:top;" headers="d23643e200 ">Members of the promotion’s loyalty program can use the promotion on their
              birthday. If the member's birthday is on Feb 29, then the member can use the
              promotion on February 29 of leap years and on March 1 of non-leap years.</td>

            <td data-label="How The Date is Found" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d23643e203 ">You can find the birthday from the member’s Contact
              record.</td>

          </tr>
          <tr class="">
            <td data-label="Event Period" class="slds-cell-wrap" style="vertical-align:top;" headers="d23643e197 ">Birthday Week</td>

            <td data-label="How It Works" class="slds-cell-wrap" style="vertical-align:top;" headers="d23643e200 ">Members of the promotion’s loyalty program can use the promotion during their
              birthday week. The birthday week is from Sunday through Saturday of the week that
              the member’s birthday falls in.</td>

          </tr>
          <tr class="">
            <td data-label="Event Period" class="slds-cell-wrap" style="vertical-align:top;" headers="d23643e197 ">Birthday Month</td>

            <td data-label="How It Works" class="slds-cell-wrap" style="vertical-align:top;" headers="d23643e200 ">Members of the promotion’s loyalty program can use the promotion during their
              birthday month. The birthday month is the month that the member’s birthday falls in.
            </td>

          </tr>
          <tr class="">
            <td data-label="Event Type" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d23643e194 ">Member’s membership anniversary</td>

            <td data-label="Event Period" class="slds-cell-wrap" style="vertical-align:top;" headers="d23643e197 ">Anniversary Day</td>

            <td data-label="How It Works" class="slds-cell-wrap" style="vertical-align:top;" headers="d23643e200 ">Members of the promotion’s loyalty program can use the promotion on their
              membership anniversary day. If the membership anniversary is on Feb 29, then the
              member can use the promotion on February 29 of leap years and on March 1 of non-leap
              years.</td>

            <td data-label="How The Date is Found" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d23643e203 ">You can find the membership anniversary date from the enrollment
              date that’s specified in the member’s Loyalty Program Member record.</td>

          </tr>
          <tr class="">
            <td data-label="Event Period" class="slds-cell-wrap" style="vertical-align:top;" headers="d23643e197 ">Anniversary Week</td>

            <td data-label="How It Works" class="slds-cell-wrap" style="vertical-align:top;" headers="d23643e200 ">Members of the promotion’s loyalty program can use the promotion during their
              membership anniversary week. The membership anniversary week is from Sunday through
              Saturday of the week that the membership anniversary falls in.</td>

          </tr>
          <tr class="">
            <td data-label="Event Period" class="slds-cell-wrap" style="vertical-align:top;" headers="d23643e197 ">Anniversary Month</td>

            <td data-label="How It Works" class="slds-cell-wrap" style="vertical-align:top;" headers="d23643e200 ">Members of the promotion’s loyalty program can use the promotion during their
              membership anniversary month. The membership anniversary month is the month that the
              membership anniversary falls in. </td>

          </tr>
        </tbody>
      </table>

## Enrollment Requirement

**Enrollment Start Date** and **Enrollment End Date**: Marketing managers can decide whether a customer must enroll in a promotion before they can receive its benefits. They can also define the window during which customers can enroll. If a promotion doesn’t have a specified enrollment period, they can select the promotion start date as the enrollment start date and leave the enrollment end date blank.

**Activity Qualification Duration** and **Activity Qualification Duration Unit**: When member enrollment is turned on, you can give each member a specific amount of time to earn the promotion’s rewards based on the member’s enrollment date and time. If you don’t specify the qualification duration, members can earn rewards at any time during the promotion.

When a member enrolls before the promotion starts, the qualification duration starts on the promotion start date. When a member enrolls after the promotion starts, the period begins on the enrollment date and ends based on the qualification duration or the promotion end date, whichever is earlier.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note To give every member the full activity qualification duration, set the enrollment end date at least one duration before the promotion end date. For example, with a 30-day duration and a promotion that ends December 31, end enrollment on or before December 1.

In promotions that reward cumulative activity, such as Engagement Trail promotions, only activity within the member’s qualification window counts.

When a member enrolls in a promotion, the qualification start and end dates are saved in the promotion party usage record. If a member unenrolls from a promotion that has an activity qualification duration, they can't re-enroll in that promotion.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example

Here’s how the window works for a promotion that starts on July 1, 12:00 AM and ends on December 31, 11:59 PM, with a 30-day activity qualification duration.

- A member who enrolls on June 1, 4:00 PM has a window from July 1, 12:00 AM to July 30, 11:59 PM.
- A member who enrolls on July 15, 2:30 PM has a window from July 15, 2:30 PM to August 14, 2:30 PM.
- A member who enrolls on December 20, 9:00 AM has a window from December 20, 9:00 AM to December 31, 11:59 PM.