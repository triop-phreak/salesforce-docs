---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e158b4acf35973ec0820273f0afcde38ca51af27ae6e9d64bd849d765fa6a73a
title: Matching Criteria in Matching Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/matching_rule_matching_criteria.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.matching_rule_matching_criteria.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4e065cb7e45311f6d49834b90c11388187d4bbfa22bf09ea9fd8cae2cce142a
description: A matching rule applies criteria to determine how closely a field on a new or edited record matches the same field on an existing record. Standard matching rules include predefined criteria. When you create a custom matching rule, you define the criteria.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Matching Criteria in Matching Rules

A matching rule applies criteria to determine how closely a field on a new or edited record matches the same field on an existing record. Standard matching rules include predefined criteria. When you create a custom matching rule, you define the criteria.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-data_quality-264-0-0-production-enus/98dab415-998c-4450-88be-9b47e8e33be5/images/icon_important.png)

Important Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:12.272727272727273%">
          <col style="width:73.63636363636363%">
          <col style="width:14.09090909090909%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4175e87">Criterion</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4175e90">Definition</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4175e93">Automatically Defined for Custom Matching Rules</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Criterion" class="slds-cell-wrap" style="vertical-align:top;" headers="d4175e87 ">Field</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d4175e90 ">
              <p>Indicates which field to compare. When selecting fields, keep the following in mind.</p>
              <ul>
                <li>The available fields depend on which object the matching rule applies to and
                  include both standard and custom fields.</li>

                <li>The supported input field types are email, lookup relationship, master-detail
                  relationship, number, phone, standard picklists, custom picklists (single-select
                  only), text, and URL. </li>

                <li>You can’t use an auto-numbered lookup or master-detail relationship field in a
                  matching rule.</li>

                <li>If you enable state and country/territory picklists, we recommend using
                  State/Province Code and Country Code in your matching rules. These fields yield
                  better results than the state and country text fields.</li>

              </ul>
            </td>

            <td data-label="Automatically Defined for Custom Matching Rules" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d4175e93 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Criterion" class="slds-cell-wrap" style="vertical-align:top;" headers="d4175e87 ">Matching Method</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d4175e90 ">Defines the method for how the fields are compared. You can use the provided
              exact matching method for almost any field, including custom fields. A fuzzy
              matching method is available for commonly used standard fields. Each matching method
              is defined by normalization and match key definitions, matching algorithms, and
              other criteria. </td>

            <td data-label="Automatically Defined for Custom Matching Rules" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d4175e93 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Criterion" class="slds-cell-wrap" style="vertical-align:top;" headers="d4175e87 ">Match Blank Fields</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d4175e90 ">
              <p>Specifies how blank fields affect whether the two fields being compared are
                considered matches.&nbsp;If you select <strong class="uicontrol">Match Blank Fields</strong> for a
                field and that field is blank in both records being compared, the fields are
                considered matches. However, if you select <strong class="uicontrol">Match Blank Fields</strong>
                for a field and that field is blank in only one of the records being compared, the
                fields aren’t considered matches.</p>
              <p style="margin-bottom:0;">If you don’t select <strong class="uicontrol">Match Blank
                  Fields</strong> for a field and that field is blank in both records being
                compared, the fields aren’t considered matches. </p>
            </td>

            <td data-label="Automatically Defined for Custom Matching Rules" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d4175e93 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Criterion" class="slds-cell-wrap" style="vertical-align:top;" headers="d4175e87 ">Match Key</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d4175e90 ">
              <p style="margin-bottom:0;">A formula that improves the speed and performance of duplicate detection. When
                the matching rule runs, it compares the match key values of the saved record with
                existing records. If the saved record has the same match key value as an existing
                record, it’s a potential duplicate and evaluated further. If the saved record has
                a unique match key value, it’s not considered a duplicate.</p>
            </td>

            <td data-label="Automatically Defined for Custom Matching Rules" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d4175e93 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-data_quality-264-0-0-production-enus/98dab415-998c-4450-88be-9b47e8e33be5/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Criterion" class="slds-cell-wrap" style="vertical-align:top;" headers="d4175e87 ">Matching Algorithm</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d4175e90 ">
              <p style="margin-bottom:0;">Defines the logic that determines whether two fields match. For the exact
                matching method, the exact matching algorithm is automatically used. For the fuzzy
                matching method, various fuzzy matching algorithms can be used. Each matching
                algorithm is scored based on how closely it matches the two fields. For example,
                if you select exact matching and the two fields match, the match score is 100. If
                the two fields don’t match, the score is 0.</p>
            </td>

            <td data-label="Automatically Defined for Custom Matching Rules" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d4175e93 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-data_quality-264-0-0-production-enus/98dab415-998c-4450-88be-9b47e8e33be5/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Criterion" class="slds-cell-wrap" style="vertical-align:top;" headers="d4175e87 ">Scoring Method</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d4175e90 ">
              <p>Determines how the matching algorithms’ match scores are calculated to come up
                with one match score for the field.&nbsp;Each matching algorithm is scored based on how
                closely it matches the two fields. Only standard matching rules use the scoring
                method.</p>
              <p>Average: Uses the average match score.</p>
              <p>Maximum: Uses the highest
                match score.</p>
              <p> Minimum: Uses the lowest match score.</p>
              <p style="margin-bottom:0;">Weighted Average:
                Uses the weight of each matching method to determine the average match
                score.</p>
            </td>

            <td data-label="Automatically Defined for Custom Matching Rules" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d4175e93 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-data_quality-264-0-0-production-enus/98dab415-998c-4450-88be-9b47e8e33be5/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Criterion" class="slds-cell-wrap" style="vertical-align:top;" headers="d4175e87 ">Threshold</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d4175e90 ">Determines the minimum match score needed for the field to be considered a
              match.&nbsp;The field is given a match score based on how closely it matches the same
              field in an existing record. </td>

            <td data-label="Automatically Defined for Custom Matching Rules" class="slds-cell-wrap" style="text-align:center;vertical-align:top;" headers="d4175e93 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-data_quality-264-0-0-production-enus/98dab415-998c-4450-88be-9b47e8e33be5/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Matching Methods Used in Matching Rules](https://help.salesforce.com/s/articleView?id=sales.matching_rules_matching_methods.htm&release=264.0.0&type=5 "The matching method determines how a specific field in a record is compared to the same field in another record. Each matching method is defined by normalization criteria, match key definitions, and matching algorithms.")
- [Matching Algorithms Used with Matching Methods](https://help.salesforce.com/s/articleView?id=sales.matching_rules_matching_algorithms.htm&release=264.0.0&type=5 "The matching method and its corresponding matching algorithms are part of the matching rule’s matching criteria. They help determine how a specific field in one record is compared to the same field in another record and whether the fields are considered matches.")
- [How Match Keys Are Generated and Used in Matching Rules](https://help.salesforce.com/s/articleView?id=sales.matching_rules_match_key_process.htm&release=264.0.0&type=5 "When a matching rule runs, it applies one or more match key formulas before applying a comprehensive matching equation. Match keys help to increase the performance of duplicate rules through a preliminary comparison that narrows the matches to the 100 most likely duplicate records. Then the rule applies the matching equation only to those likely matches.")