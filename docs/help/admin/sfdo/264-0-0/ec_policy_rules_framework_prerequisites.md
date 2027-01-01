---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f4219da11c26e3fef754a22c127fbc7afd1fa3c9429d4f2cb96320f08a955dd
title: Policy Rules Framework Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_policy_rules_framework_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_policy_rules_framework_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99a2d080ca24c7315c1742a1ed8c9985a3a57b2efd62dc473b27d1cf46bf8fbc
description: Before you set up the Policy Rules Framework in Education Cloud, make sure that Advanced Academic Operations is turned on and that you create the required Decision Explainer records. Decision Explainer records capture logs for every rule run, so you can see how and why a decision, such as student eligibility or score calculation, was made.
products:
  - Education
release: "264"
---
# Policy Rules Framework Prerequisites

Before you set up the Policy Rules Framework in Education Cloud, make sure that Advanced Academic Operations is turned on and that you create the required Decision Explainer records. Decision Explainer records capture logs for every rule run, so you can see how and why a decision, such as student eligibility or score calculation, was made.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83683e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83683e75 ">To turn on Advanced Academic Operations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83683e75 ">Education Cloud Full Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83683e75 ">To create Decision Explainer records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83683e75 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

1. Make sure that [Advanced Academic Operations](https://help.salesforce.com/s/articleView?id=sfdo.ec_advanced_academic_operations.htm&release=264.0.0&type=5 "Use Advanced Academic Operations to extend Education Cloud with student information system (SIS) capabilities that streamline and automate academic processes.") is turned on.
2. From Setup, in the Quick Find box, enter Decision Explainer, and then select **Business Process Type Definition**.
3. Select **New Business Process Type Definition**.
    1. Enter a label for the record.
    2. Enter EduGpaCalc as the developer name.
    3. Select **Explainability Service** as the application usage type.
    4. Save your changes.
4. In the sidebar, select **Application Subtype Definition**.
5. Select **New Application Subtype Definition**.
    1. Enter a label for the record.
    2. Enter EduGpaCalc as the developer name.
    3. Select **Explainability Service** as the application usage type.
    4. Save your changes.
6. In the sidebar, select **Explainability Action Definition**.
7. Select **New Explainability Action Definition**.
    1. Enter a label for the record.
    2. Enter EduGpaCalc as the developer name.
    3. Find and select **EduGpaCalc** as the business process type.
    4. Select **Education Cloud** as the application type.
    5. Select **Other** as the action log schema type.
    6. Find and select **EduGpaCalc** as the application subtype.
    7. Save your changes.
8. In the sidebar, select **Explainability Action Version**.
9. Select **New Explainability Action Version**.
    1. Enter EduGpaCalc as the label.
    2. Find and select **EduGpaCalc** as the explainability action definition.
    3. Select **Active**.
    4. Save your changes.

SEE ALSO:

- [Decision Explainer](https://help.salesforce.com/s/articleView?id=ind.concept_decision_explainer.htm&language=en_US)