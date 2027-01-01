---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8f7c85c3fd188bbb2383a57d21d4ebafdbcf6ccd82dfcff631c66797bb26659
title: Rate a Group Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_rate_group_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_rate_group_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 186d7ac4cf23e99b5a4f03f43215909c241fa902ad177eea7af899b02113927a
description: Use rating to calculate premiums for group quotes based on census data, plan selection, and pricing procedures. Rating runs either at the member level or the group summary level depending on the value selected in the Census Rating Type field on the quote.
products:
  - Insurance
release: "264"
---
# Rate a Group Quote

Use rating to calculate premiums for group quotes based on census data, plan selection, and pricing procedures. Rating runs either at the member level or the group summary level depending on the value selected in the Census Rating Type field on the quote.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d339152e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d339152e70 ">To rate a group quote</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d339152e70 ">Digital Insurance Group Census Quote Contract Management, Digital Insurance Group
              Census Quote Contract Management Partner Community</td>

          </tr>
        </tbody>
      </table>

Create separate pricing procedures for member-based and summary-based plans, and then define the corresponding procedure plan definitions.

Considerations

- The quote must include at least one group insurance product.
- The census must contain either summary data (for summary-based rating) or at least one member record (for member-based rating).
- Configure each group insurance product with at least one coverage record for every group summary and placeholder group census member combination.
- Census Rating Type field controls how rating is applied:
    - Member-based: Calculates premiums at the family or member level by applying member attributes, coverages, and plan details.
    - Summary-based: Calculates premiums for all members based on summary information about the group census or group class along with plans, coverages and its attribute selection.
    - Member Stored: Calculates a premium for each member by using individual member attributes and stores the member’s premium, tax, and fee amounts in the Group Census Member Plan and Group Census Member Plan Surcharge records. Member-level cost detail is available only when the census uses Member Stored rating. [Learn more about rating types](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_choose_member_premium_calculation.htm&release=264.0.0&type=5 "Select the rating approach that provides the pricing detail required for the group. After the member plan and coverage configuration is established, choose how the group census should be rated.")
- Taxes and fees are calculated as part of rating. A quote line item supports up to 5 fees and up to 5 taxes. See [Taxes and Fees for Group Benefits](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_taxes_and_fees.htm&release=264.0.0&type=5 "Apply taxes and fees to group benefit products as configurable surcharges that calculate, sequence, and persist through the full policy lifecycle, from quoting and rating through endorsement, cancellation, and renewal.").
- If a product uses an external pricing service, rating retrieves premium amounts from that service. Taxes and fees are always calculated internally. See [External Pricing for Group Benefits](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_external_pricing.htm&release=264.0.0&type=5 "Use an external pricing service to calculate premium amounts for group benefit products, with configurable aggregation across the group hierarchy and proration behavior throughout the policy lifecycle.").
- If you upload a new census or change group member and dependent values such as birth date or gender, run the Rate action again to apply the new data.
- You can rate up to 30 summary-based plans and 150,000 census members at a time.
- You can rate up to 30 member-based plans and 3,000 members at a time.
- If a quote contains more than 30 plans, don't use Rate All Plans. Instead:
    - Rate the first 30 plans individually with Rate Plan. Wait for those ratings to complete.
    - Continue with the next set of up to 30 plans.

How premiums are calculated

- Coverage Premium:
    - Member-Based Rating – The pricing procedure returns coverage premiums for each member. These premiums are aggregated across all members in a group class or group census (based on configuration) to calculate the cumulative coverage premium. This cumulative amount is reflected on the quote line item for the coverage product.
    - Summary-Based Rating – The pricing procedure returns coverage premiums at the summary level. The returned premium is treated as the cumulative coverage premium for the entire group class or group census (based on configuration).
    - Member Stored Rating – The pricing procedure uses individual member attributes, and the resulting premium, tax, and fee amounts are stored for each member plan. Group Census Member Plan records store the per-member, per-coverage premium totals. Group Census Member Plan Surcharge records store the tax and fee breakdown for each coverage.
- Group Summary Aggregation – For both member-based and summary-based rating, the quote line item for the group summary product aggregates all coverage premiums associated with that group summary.

1. From the App Launcher, find and select **Quotes**.
2. Open the quote you want to rate.
3. Choose one of the following actions:
    
    - To rate the entire quote, click **Rate Quote**.
    - To rate an individual plan, open the row action menu next to the quote line item and click **Rate**.
4. Wait for the rating process to complete. Status messages show the progress of the latest request. If you make changes after the status shows Completed, the status still shows Completed.
5. Review the calculated premiums in the Quote Line Item Grid.
6. If the quote uses Member Stored rating, review the updated member-level costs.
    
    See [Review Member-Level Costs](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_review_member_level_costs.htm&release=264.0.0&type=5 "See how costs break down by coverage for each member and dependent, and identify member-specific configurations that affect pricing.").

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_example.png)

Example

For Globex Inc., after Anita's Extended Care coverage is included and the quote is configured for Member Stored rating, rate the Dental Platinum product to recalculate the quote pricing before the group moves to contract creation.

#### See Also

- [Choose How to Calculate Member Premiums](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_choose_member_premium_calculation.htm&release=264.0.0&type=5 "Select the rating approach that provides the pricing detail required for the group. After the member plan and coverage configuration is established, choose how the group census should be rated.")
- [Taxes and Fees for Group Benefits](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_taxes_and_fees.htm&release=264.0.0&type=5 "Apply taxes and fees to group benefit products as configurable surcharges that calculate, sequence, and persist through the full policy lifecycle, from quoting and rating through endorsement, cancellation, and renewal.")
- [External Pricing for Group Benefits](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_external_pricing.htm&release=264.0.0&type=5 "Use an external pricing service to calculate premium amounts for group benefit products, with configurable aggregation across the group hierarchy and proration behavior throughout the policy lifecycle.")
- [How Member-Level Cost Breakdown Works](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_member_level_cost_breakdown.htm&release=264.0.0&type=5 "Review how group insurance pricing is calculated and stored for individual members and dependents, including premium, tax, and fee amounts at the coverage level.")