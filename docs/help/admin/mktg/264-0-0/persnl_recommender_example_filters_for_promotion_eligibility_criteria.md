---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8670f0233e0075315b8d159dadf05089d2bb72b0c27a0b2273f90ea46bf5ecb4
title: Example Filters for Promotion Eligibility Criteria
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_recommender_example_filters_for_promotion_eligibility_criteria.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_example_filters_for_promotion_eligibility_criteria.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45ff40d6c5dc13be2358c50a77156479d737c191dc0700377c98670960b70a96
description: Promotions often include criteria around who is eligible to receive it. While Salesforce Personalization does not enforce end-stage validation criteria, such as meeting a minimum spend at checkout, you can suppress recommendations by filtering by profile criteria or user context.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Example Filters for Promotion Eligibility Criteria

Promotions often include criteria around who is eligible to receive it. While Salesforce Personalization does not enforce end-stage validation criteria, such as meeting a minimum spend at checkout, you can suppress recommendations by filtering by profile criteria or user context.

Here’s a list of use cases to define eligibility criteria around promotions in the Salesforce standard data model, and how these use cases translate as filtering criteria in a recommender.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Use Case</strong></td>

          <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Filter Configuration</strong></td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Limit access to promotion based on Promotion Market Segments inclusion where the
            individual must be part of all segments</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><strong>Include or Exclude Filter:</strong> Include</p>
            <p><strong>Item Data Graph Filter: </strong>Promotion &gt; Promotion Market Segment &gt; Market
              Segment</p>
            <p><strong>Filter Type:</strong> {profile dg}</p>
            <p><strong>Operator</strong>: isSubset</p>
            <p style="margin-bottom:0;"><strong>Evaluation Criteria</strong>: Unified Individual &gt; Segments.Unified Individual -
              Latest</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Limit access to promotion based on Promotion Market Segments inclusion where the
            individual can be part of any segments</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><strong>Include or Exclude Filter</strong>: Include</p>
            <p><strong>Item Data Graph Filter:</strong> Promotion &gt; Promotion Market Segment &gt; Market
              Segment</p>
            <p><strong>Filter Type</strong>: {profile dg}</p>
            <p><strong>Operator</strong>: match any</p>
            <p style="margin-bottom:0;"><strong>Evaluation Criteria</strong>: Unified Individual &gt; Segments.Unified Individual -
              Latest</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Limit access to the loyalty program (which contains promotions and offers) based
            on loyalty tier attribute</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><strong>Include or Exclude Filter:</strong> Include</p>
            <p><strong>Item Data Graph Filter</strong>: Promotion &gt; Loyalty Program &gt; Loyalty Member Tier &gt;
              Loyalty Tier</p>
            <p><strong>Filter Type</strong>: {profile dg}</p>
            <p><strong>Operator</strong>: is equal to</p>
            <p style="margin-bottom:0;"><strong>Evaluation Criteria</strong>: profileDG.Individual__dlm &gt; … &gt; Loyalty Member Tier &gt;
              Loyalty Tier</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Limit access to the Program (which contains promotions and offers) based on
            loyalty tier group attribute</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><strong>Include or Exclude Filter</strong>: Include</p>
            <p><strong>Item Data Graph Filter</strong>: Promotion &gt; Loyalty Program &gt; Loyalty Member Tier &gt;
              Loyalty Tier &gt; Loyalty Tier Group</p>
            <p><strong>Filter Type</strong>: {profile dg}</p>
            <p><strong>Operator</strong>: is equal to</p>
            <p style="margin-bottom:0;"><strong>Evaluation Criteria</strong>: profileDG.Individual__dlm &gt; … &gt; Loyalty Member Tier &gt;
              Loyalty Tier &gt; Loyalty Group Tier</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Show promotions and child offers that are relevant to the product page that the
            individual is currently viewing</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><strong>Include or Exclude Filter</strong>: Include</p>
            <p><strong>Item Data Graph Filter</strong>: Promotion &gt; Promotion Product</p>
            <p><strong>Filter Type</strong>: {decision context}</p>
            <p><strong>Operator</strong>: match any</p>
            <p style="margin-bottom:0;"><strong>Evaluation Criteria</strong>: Promotion &gt; Promotion Product &gt; Products.ID</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Show promotions and child offers that are relevant to the product category page
            that the user is currently viewing</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><strong>Include or Exclude Filter</strong>: Include</p>
            <p><strong>Item Data Graph Filter</strong>: Promotion &gt; Promotion Product Category</p>
            <p><strong>Filter Type</strong>: {decision context}</p>
            <p><strong>Operator</strong>: match any</p>
            <p style="margin-bottom:0;"><strong>Evaluation Criteria</strong>: Promotion &gt; Promotion Product Category &gt;
              Products.Category ID</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Show promotions and child offers for product that an individual has not
            purchased</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><strong>Include or Exclude Filter</strong>: Include</p>
            <p><strong>Item Data Graph Filter</strong>: Promotion &gt; Promotion Product, orOffer &gt; Offer
              Product</p>
            <p><strong>Filter Type</strong>: {profile dg}</p>
            <p><strong>Operator</strong>: Is Not Equal To</p>
            <p style="margin-bottom:0;"><strong>Evaluation Criteria</strong>: Unified Individual &gt; Linked Individual &gt; Individual &gt;
              Sales Order Products &gt; Item ID</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Show eligible promotions based on the individual’s birth date</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><strong>Include or Exclude Filter</strong>: Include</p>
            <p><strong>Item Data Graph Filter</strong>: Promotion &gt; Promotion Channel</p>
            <p><strong>Filter Type</strong>: {decision context}</p>
            <p><strong>Operator</strong>: match any</p>
            <p style="margin-bottom:0;"><strong>Evaluation Criteria</strong>: {!PromotionChannel}</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Show partner promotions - partner product is linked to the promotion through
            Promotion Loyalty Partner Product object (could be product or product
            category)</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p><strong>Include or Exclude Filter</strong>: Include</p>
            <p><strong>Item Data Graph Filter</strong>: Promotion &gt; Promotion Product</p>
            <p><strong>Filter Type</strong>: {decision context}</p>
            <p><strong>Operator</strong>: match any</p>
            <p style="margin-bottom:0;"><strong>Evaluation Criteria</strong>: Promotion &gt; Loyalty Program &gt; Loyalty Program Partner &gt;
              Loyalty Partner Product</p>
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Recommendation Filter Operators](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_filters_operators.htm&release=264.0.0&type=5 "Select the appropriate operator to compare catalog fields against static values, customer profile attributes, or session context to refine recommendation logic.")