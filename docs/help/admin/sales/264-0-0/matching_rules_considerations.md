---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db7c1ecc3fbd3c8c4667eaec839bc179980825b7c90f612dc6c52fc1a70b731e
title: Things to Know Before You Customize Matching Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/matching_rules_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.matching_rules_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e63db430aa3405ad62059091c359c9a592a00601f4ebfc88988bb7988a2c2bd4
description: Review considerations for customizing matching rules.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Things to Know Before You Customize Matching Rules

Review considerations for customizing matching rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:75%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7519e79">Consideration</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7519e82">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d7519e79 ">Limits</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7519e82 ">
              <ul>
                <li>Up to five matching rules can be activated or deactivated at a time.</li>

                <li>Up to five active matching rules are allowed per object.</li>

                <li>Up to 25 total active matching rules are allowed.</li>

                <li>Up to 100 total matching rules are allowed (both active and inactive).</li>

                <li>Only one lookup relationship field is allowed per matching rule.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d7519e79 ">Order of Evaluation of Certain Fuzzy Matching Method Segments</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7519e82 ">
              <p>Suppose the following: a matching rule includes a filter with logic that includes
                an OR operator, and the segments before and after the operator include the same
                field with a fuzzy matching method. The rule evaluates only the filter segment
                closest to the end, and ignores the others.</p>
              <p>As another example, suppose that a filter criterion has 1 = account name (fuzzy),
                2 = address (exact), 3 = phone (exact), and 4 = zipcode (exact). If filter logic
                is (1 AND 2) OR (1 AND 3) OR (1 AND 4), the rule evaluates only (1 AND 4) and
                ignores both (1 AND 2) and (1 AND 3).</p>
              <p>If filter logic is (1 AND 2) OR (1 AND 3) OR (1 AND 4) OR (2 AND 4), the rule
                evaluates (1 AND 4) OR (2 AND 4). Both (1 AND 2) and (1 AND 3) are ignored.</p>
              <p>To avoid skipped logic, create a matching rule for each OR segment that includes
                the same fuzzy fields.</p>
              <p style="margin-bottom:0;">Use either fuzzy or exact matching. Duplicates aren’t detected if you include
                both matching types in one rule.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d7519e79 ">International Data</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7519e82 ">Standard and custom matching rules that use fuzzy matching methods support only
              Latin characters. If you're using international data, we recommend using the exact
              matching method with your matching rules.</td>

          </tr>
          <tr class="">
            <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d7519e79 ">Lookup Fields</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7519e82 ">If the value of a lookup field is a person account and the matching rule
              includes a contact lookup field, the matching rule isn't applied. All contact lookup
              fields, except Reports To on the Contact object, contain both contacts and person
              accounts. You can configure a lookup filter to exclude person accounts. To match on
              person account values, use an account lookup field instead.</td>

          </tr>
          <tr class="">
            <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d7519e79 ">Number Fields</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7519e82 ">When you check for duplicates with the
              <code>Datacloud.FindDuplicates</code> Apex method, a matching rule that uses
              the exact matching method on a number field with 0 decimal places can miss
              duplicates. Apex treats the value in the record being checked as a decimal, such as
              654321.0, but the value in existing records is a whole number, such as 654321. To
              detect these duplicates, set the number field to at least 1 decimal place.
            </td>

          </tr>
          <tr class="">
            <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d7519e79 ">Records in Hierarchies</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7519e82 ">If the record chosen as primary is below another selected duplicate in a
              hierarchy, you can't finish merging. Choose a different primary record or edit the
              Parent Account or Reports To value on one of the records.</td>

          </tr>
          <tr class="">
            <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d7519e79 ">Fields That Become Unavailable</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7519e82 ">If a field on an object is no longer available in your org, it can cause
              matching rules with mappings to this field to be ignored. When the fields in your
              org change, check all duplicate rule field mappings for an object.</td>

          </tr>
          <tr class="">
            <td data-label="Consideration" class="slds-cell-wrap" style="vertical-align:top;" headers="d7519e79 ">Shield Platform Encryption</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7519e82 ">
              <p>Standard and custom matching rules that include fields with Shield Platform
                Encryption detect duplicates as long as those fields are encrypted
                deterministically. Probabilistic encryption isn't supported.</p>
              <p>When you rotate your key material, you must update custom matching rules that
                reference encrypted fields. After you rotate your key material, deactivate and
                then reactivate the affected matching rules. Then contact Salesforce to request
                the background encryption process. When the background encryption process is
                finished, your matching rules can access the data encrypted with your active key
                material.</p>
              <p>Service protections ensure that loads are balanced across the system. The
                matching service searches for match candidates until they find all matches or up
                to 200 matches. With Shield Platform Encryption, the service search maximum is 100
                candidates. With encryption, you could find fewer or no possible duplicate
                records.</p>
              <p style="margin-bottom:0;">Duplicate jobs aren't supported.</p>
            </td>

          </tr>
        </tbody>
      </table>