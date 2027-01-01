---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b64387647c4112501c0b249908b1da9d97acca0e0c2fd48acbf12754cba66b76
title: Supported Operators for Event and Action Rule Conditions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_supported_operators_for_event_and_action_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_supported_operators_for_event_and_action_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97f5a5c183f5ecfab5b79555c3a6f4f9531b0087deeb43b97ed6308ff78a956f
description: To trigger a data action, you can select one or more event rules based on the record actions and specify when to publish data using OR and AND conditions.
products:
  - Data 360
release: "264"
---
# Supported Operators for Event and Action Rule Conditions

To trigger a data action, you can select one or more event rules based on the record actions and specify when to publish data using OR and AND conditions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

![Event and Action Rules](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_event_and_action_rules.png)

When adding conditions, you can use these operators for objects to evaluate a data action.

 
| Operator | Description |
| --- | --- |
| Is Equal To | The attribute value is the same as the specified value. For example, to select records where the product category is Clothing, use this operator and enter Clothing as the input value. |
| Is Not Equal To | The attribute value doesn’t match the specified value. For example, to select records where the product category isn’t equal to Clothing, use this operator and enter Clothing as the input value. |
| Is In | The attribute value must be in a multivalue, comma-separated list. For example, to select records from certain countries in the APAC region, use this operator and specify the list of countries to include such as Japan, Malaysia, Singapore. |
| Is Not In | The attribute value isn’t in a multivalue, comma-separated list. For example, to omit records from certain countries in the APAC region, use this operator and specify the list of countries to exclude such as Japan, Malaysia, Singapore. |
| Does Not Contain | The attribute value doesn't contain the specified value. For example, to select records from a subscription list that doesn’t contain website, phone, and email, use this operator and specify website, phone, email as input values. |
| Contains | The attribute value contains the specified value. For example, to select records from a subscription list that contains website, phone, and email, use this operator and specify website, phone, email as input values. |
| Contains Regular Expression | The attribute value contains or matches the regular expression in the specified value. For example, to select records from cities that contain specific characters, such as San in San Francisco, San Jose, or San Antonio, use this operator and specify the expression San as the input value. |
| Does Not Contain Regular Expression | The attribute value doesn’t contain or match the regular expression in the specified value. For example, to select records from cities that don’t include a specific character, use this operator and specify the expression as the input value. |
| Begins With | The attribute value begins with the specified value. For example, to select records for movies with titles beginning with specific characters such as Life in Life Is Beautiful or Life Is Good, use this operator and specify the expression Life as the input value. |
| Ends With | The attribute value ends with the specified value. |
| Exists As A Whole Word | The attribute value matches the entire word in the specified value. For example, if your subscription ID is Smith, Z07257, use this operator and enter Smith or Z07257 as the input value. |
| Has No Value | Evaluates if the value is null or empty. |
| Is True | Evaluates if the attribute value is present and if it’s true. For example, use this operator to check if an individual user profile is anonymous. |
| Is False | Evaluates if the attribute value is present and if it’s false. For example, use this operator to check whether a user’s subscription is current. |
| Is Null | Evaluates if the attribute value isn’t defined. For example, use this operator to check whether the consent status of a user isn’t defined. |
| Is Not Null | Evaluates if the attribute value is defined. For example, use this operator to check whether the consent status of a user is defined. |

The Record Updated event rule supports these change operators. These change operators aren’t available for related objects.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96879e253">Operator</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d96879e256">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d96879e253 ">Changed From</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96879e256 ">Evaluates whether the attribute value has changed from the previous value. For
              example, use this operator to check whether the user has changed their consent
              status from Yes.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d96879e253 ">Changed To</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96879e256 ">Evaluates whether the attribute value has changed to a specific value. For
              example, use this operator to check whether the user has changed their consent
              status to “opt out.”</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d96879e253 ">Is Changed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96879e256 ">Evaluates whether the attribute value has changed. For example, use this
              operator to check whether the user’s subscription status has changed.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d96879e253 ">Is Not Changed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96879e256 ">
              <p>Evaluates whether the attribute value is the same as the previous value. </p>
              <p style="margin-bottom:0;">For
                example, use this operator to check whether the user’s subscription status hasn’t
                changed.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d96879e253 ">Is Empty String</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96879e256 ">
              <p>Checks whether a text field value is an empty string. For example, use this
                operator to check whether the user’s name is empty. </p>
              <p>Operator
                representation:</p><a name="c360_a_supported_operators_for_event_and_action_rules__ul_t5y_lzm_vdc"><!-- --></a>
              <ul id="c360_a_supported_operators_for_event_and_action_rules__ul_t5y_lzm_vdc">
                <li>Is Empty String(null) = false </li>
                <li>Is Empty String(“”) = true </li>
                <li>Is Empty String(“Matt”) = false </li>
                <li>Is Empty String(” Matt “) = false</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d96879e253 ">Is Not Empty String</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96879e256 ">
              <p>Checks whether a text field value isn’t an empty string. For example, use this
                operator to check whether the user’s name isn’t empty.</p>
              <p>Operator
                representation:</p><a name="c360_a_supported_operators_for_event_and_action_rules__ul_twl_tzm_vdc"><!-- --></a>
              <ul id="c360_a_supported_operators_for_event_and_action_rules__ul_twl_tzm_vdc">
                <li>Is Not Empty String(null) = true </li>
                <li>Is Not Empty String(“”) = false </li>
                <li>Is Not Empty String(“Matt”) = true</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d96879e253 ">Has Increased</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96879e256 ">The attribute value has increased from the previous value.</td>

          </tr>
          <tr class="">
            <td data-label="Operator" class="slds-cell-wrap" style="vertical-align:top;" headers="d96879e253 ">Has Decreased</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d96879e256 ">The attribute value has decreased from the previous value.</td>

          </tr>
        </tbody>
      </table>