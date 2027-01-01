---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f21fbaebc288a60eca12521a213f6f8e93cdf4e086a9e3f47f31c2b1bfd96f7e
title: Optional Coverage Rules for Quoting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_optional_coverage_rules_for_quoting_613045.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_optional_coverage_rules_for_quoting_613045.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9937b262c765b7fe37c8fb15c8fe6dec196fa8432f55378deec9296b7d65e8d
description: When you make changes to insured items, insured parties, and coverages on the Quote UI, optional coverage rules run. Which rules run and what the system does depends on what you've done to the quote.
products:
  - Insurance
release: "264"
---
# Optional Coverage Rules for Quoting

When you make changes to insured items, insured parties, and coverages on the Quote UI, optional coverage rules run. Which rules run and what the system does depends on what you've done to the quote.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

The Vlocity Insurance Quote Lightning web component does not support grandchild coverages. Use the Insurance Quote Commercial LWC if you need the ability to configure coverages at the grandchild level.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d167521e56">
              <p style="margin-bottom:0;">Action</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d167521e62">
              <p style="margin-bottom:0;">Eligibility Rules Run?</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d167521e68">
              <p style="margin-bottom:0;">Required Coverage Rules Run?</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d167521e74">
              <p style="margin-bottom:0;">Default Selected Rules Run?</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d167521e80">
              <p style="margin-bottom:0;">Validation Rules Run?</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d167521e87">
              <p style="margin-bottom:0;">Relationship Rules Run?</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e56 ">
              <p style="margin-bottom:0;">Add root product</p>
            </td>

            <td data-label="Eligibility Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e62 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Required Coverage Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e68 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Default Selected Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e74 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Validation Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e80 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Relationship Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e87 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e56 ">
              <p style="margin-bottom:0;">Edit root product</p>
            </td>

            <td data-label="Eligibility Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e62 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Required Coverage Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e68 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Default Selected Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e74 ">&nbsp;</td>

            <td data-label="Validation Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e80 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Relationship Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e87 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e56 ">
              <p style="margin-bottom:0;">Add insured item</p>
            </td>

            <td data-label="Eligibility Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e62 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Required Coverage Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e68 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Default Selected Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e74 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Validation Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e80 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Relationship Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e87 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e56 ">
              <p style="margin-bottom:0;">Edit insured item</p>
            </td>

            <td data-label="Eligibility Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e62 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Required Coverage Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e68 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Default Selected Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e74 ">&nbsp;</td>

            <td data-label="Validation Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e80 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Relationship Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e87 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e56 ">
              <p style="margin-bottom:0;">Delete insured item</p>
            </td>

            <td data-label="Eligibility Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e62 ">
            </td>

            <td data-label="Required Coverage Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e68 ">
            </td>

            <td data-label="Default Selected Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e74 ">
            </td>

            <td data-label="Validation Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e80 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Relationship Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e87 ">
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e56 ">
              <p style="margin-bottom:0;">Add a grandchild insured item</p>
            </td>

            <td data-label="Eligibility Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e62 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Required Coverage Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e68 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Default Selected Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e74 ">&nbsp;</td>

            <td data-label="Validation Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e80 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Relationship Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e87 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e56 ">
              <p style="margin-bottom:0;">Edit a grandchild insured item</p>
            </td>

            <td data-label="Eligibility Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e62 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Required Coverage Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e68 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Default Selected Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e74 ">&nbsp;</td>

            <td data-label="Validation Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e80 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Relationship Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e87 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e56 ">
              <p style="margin-bottom:0;">Delete a grandchild insured item </p>
            </td>

            <td data-label="Eligibility Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e62 ">
            </td>

            <td data-label="Required Coverage Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e68 ">
            </td>

            <td data-label="Default Selected Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e74 ">
            </td>

            <td data-label="Validation Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e80 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Relationship Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e87 ">
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e56 ">
              <p style="margin-bottom:0;">Add optional coverage</p>
            </td>

            <td data-label="Eligibility Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e62 ">
            </td>

            <td data-label="Required Coverage Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e68 ">
            </td>

            <td data-label="Default Selected Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e74 ">
            </td>

            <td data-label="Validation Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e80 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Relationship Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e87 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e56 ">
              <p style="margin-bottom:0;">Edit optional coverage</p>
            </td>

            <td data-label="Eligibility Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e62 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Required Coverage Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e68 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Default Selected Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e74 ">&nbsp;</td>

            <td data-label="Validation Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e80 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Relationship Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e87 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e56 ">
              <p style="margin-bottom:0;">Remove optional coverage</p>
            </td>

            <td data-label="Eligibility Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e62 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Required Coverage Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e68 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Default Selected Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e74 ">&nbsp;</td>

            <td data-label="Validation Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e80 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

            <td data-label="Relationship Rules Run?" class="slds-cell-wrap" style="vertical-align:top;" headers="d167521e87 ">
              <p style="margin-bottom:0;">✔️</p>
            </td>

          </tr>
        </tbody>
      </table>

For all optional coverage rules, if a message appears, it's in colored text. The colors mean:

- Blue = Information message. Read it and keep it in mind. Sometimes these messages make recommendations about configuring the quote.
- Yellow = Warning message. You may have made a choice that's not against any rules but could cause problems down the road.
- Red = Error. This rule evaluated to true, which created an error condition you need to resolve before you can rate the quote.

## Validation Rules Results

The results of these rules runs are stored in JSONMessage format on the quote line item they apply to.

If a validation rule evaluates to true and it impacts an attribute on a coverage that you need to pay attention to, a message appears that tells you what the rule requires for the coverage to remain valid.

If a validation rule with Severity = Error evaluates to true, the system blocks you from rating the quote until you fix the problem. An error message appears that tells you what the problem is.

## Relationship Rules

If a required relationship rule evaluates to true, another optional coverage is required. The second optional coverage is added automatically and can't be removed. (It's displayed as a required coverage.)

If an Exclude relationship rule evaluates to true, the other optional coverage specified in the rule must be excluded from the quote. The Add button for that coverage is disabled (grayed out) and the coverage gets added to the exclusion node in the quote line item JSON.

You first choose optional coverage 1 that doesn't have an Exclude rule attached to it. Then you choose optional coverage 2, which has an Exclude rule that excludes optional coverage 1 when optional coverage 2 is chosen.

The system shows an error message that tells you which two optional coverages are in conflict and disables the Rate Now button. You must fix the problem (remove one of the optional coverages) before you can rate the quote.

- **[Profile-Based Optional Coverage Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_profile_based_optional_coverage_rules.htm&release=264.0.0&type=5)**  
    Customize optional coverage rule behaviors for users based on the user profiles.
- **[Scope of Rule Evaluations](https://help.salesforce.com/s/articleView?id=ind.insurance_scope_of_rule_evaluations.htm&release=264.0.0&type=5)**  
    Editing root items, insured items, insured item parties, or coverages can change how optional coverage rules evaluate.