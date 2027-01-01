---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dee202f709e8ba369116e5257ca75a8441c1ad13fa5cad8146466c082ca3bac9
title: Add and Configure Products on a Group Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_add_and_configure_group_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_add_and_configure_group_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5332aebfbe338ad5dfa2e560cb72c1635e625879534345ff33774a9bdc5d1899
description: Use the configurator to add a root product to a group quote and configure its group classes, members, and coverages.
products:
  - Insurance
release: "264"
---
# Add and Configure Products on a Group Quote

Use the configurator to add a root product to a group quote and configure its group classes, members, and coverages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d243966e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d243966e70 ">To add and configure products on group quote</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d243966e70 ">Digital Insurance Group Census Quote Contract Management, Digital Insurance Group
              Census Quote Contract Management Partner Community</td>

          </tr>
        </tbody>
      </table>

Census Rating Type

When you create a group quote, you must select a Census Rating Type. This choice determines the level of detail used to calculate premiums.

- Summary Based – Uses attributes from the Group Census Group Class Summary entity. Admins configure attributes such as Total Members or Total Dependents and link them to fields on the group class summary. This option is useful when you want faster, high-level rating without evaluating each member individually. Premiums are calculated at the group class summary level.
- Member Based – Uses attributes from the Group Census Member entity. Admins configure attributes such as Age and Gender and link them to fields on the member record. This option is useful when you need more accurate pricing based on each member or family. Rating is applied at the member or family level, and premiums are calculated at the overall group level.
- Member Stored – Uses individual member attributes during rating and retains the resulting member-level premium, tax, and fee amounts. This option is useful when you want to review the cost for each member and dependent, down to the coverage level, or when you use capabilities that require individual member pricing. The amounts are stored in Group Census Member Plan and Group Census Member Plan Surcharge records. [Learn more about choosing how to calculate member premiums](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_choose_member_premium_calculation.htm&release=264.0.0&type=5 "Select the rating approach that provides the pricing detail required for the group. After the member plan and coverage configuration is established, choose how the group census should be rated.").

1. From the App Launcher, find and select **Quotes**.
2. Click **New Quote**.
3. Specify these details.
    
    - Enter a name.
    - Select Insurance Quote Type as **New Group Business**.
    - Select the Group Census to use.
    - Select an account.
    - Choose a census rating type: Summary Based, Member Based, or Member Stored.
4. Save your changes.
5. On the quote details page, click **Browse Catalogs**.
6. Select a price book. For example, Standard Price Book.
7. Save your changes.
8. Select a catalog. For example Group Insurance.
9. Click **Next**.
    
    The product catalog shows all product categories and products in those categories.
10. Find the product you want to add. For example, Critical Illness Silver.
11. Click configure (gear icon) next to a selected product or add the root product directly and then configure the product later from the Insurance Quote Line Item Grid.
12. Configure the selected product.
    1. Click **Add Group Summary**.
        
        - If members in your census are associated with a group class, select one or more group census group class summary records based on the group classes for which you want the product to be available.
        - If the members in your census aren’t associated with a group class or you want the same configuration for all the members irrespective of group classes, select the group census group class summary record where group class is blank. This record represents the entire group census.
    2. Save your changes. The configurator API invokes the product configuration flow. For each group census group summary record, the configurator creates a group class instance, links extended attributes, adds a member placeholder, and adds the product’s coverages under that member.
        
        During rating, this placeholder member is replaced with the specific members of the associated group census to fetch the attributes in case of member-based rating.
    3. Use the gear icon against the member quote line item to configure coverages applicable to all the members within that group class or group census.
13. Click **Save and Exit** to apply the configuration and return to the quote. The Quote Line Item Grid shows the complete hierarchy: Root Product, Group Class, Members, and Coverages.

To give an individual member a plan, coverage, or attribute configuration that differs from the standard group class configuration, see [Bespoke Plan Configuration](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bespoke_plan_configuration.htm&release=264.0.0&type=5 "Use bespoke plan configuration to allow specific group members to override their default plans and coverage attributes within the guardrails set by their group class."). If the quote uses Member Stored rating, you can review the cost for each member after you rate the quote. See [Review Member-Level Costs](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_review_member_level_costs.htm&release=264.0.0&type=5 "See how costs break down by coverage for each member and dependent, and identify member-specific configurations that affect pricing.").

#### See Also

- [How Bespoke Plan Configuration Works](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bespoke_plan_configuration.htm&release=264.0.0&type=5 "Use bespoke plan configuration to allow specific group members to override their default plans and coverage attributes within the guardrails set by their group class.")
- [Choose How to Calculate Member Premiums](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_choose_member_premium_calculation.htm&release=264.0.0&type=5 "Select the rating approach that provides the pricing detail required for the group. After the member plan and coverage configuration is established, choose how the group census should be rated.")
- [Taxes and Fees for Group Benefits](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_taxes_and_fees.htm&release=264.0.0&type=5 "Apply taxes and fees to group benefit products as configurable surcharges that calculate, sequence, and persist through the full policy lifecycle, from quoting and rating through endorsement, cancellation, and renewal.")
- [Rate a Group Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_rate_group_quote.htm&release=264.0.0&type=5 "Use rating to calculate premiums for group quotes based on census data, plan selection, and pricing procedures. Rating runs either at the member level or the group summary level depending on the value selected in the Census Rating Type field on the quote.")