---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16f364a224d7c96d185e2f38b8cda3448aee2ab688cd1af65ec482eb13d6f779
title: Clone Validation Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/fields_cloning_field_validation_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.fields_cloning_field_validation_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cb0b4afa7a62c3ef40ba569ae08d6d4390d5317efbb6fdd6e56690180b29b44
description: Create new validation rules quickly by using existing rules as your starting point.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Clone Validation Rules

Create new validation rules quickly by using existing rules as your starting point.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86648e89">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86648e89 ">To view field validation rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86648e89 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86648e89 ">To define or change field validation rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86648e89 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the management settings for the relevant object, go to Validation Rules.
2. In the Validation Rules related list, click the name of the validation rule.
3. Click **Clone**.
4. [Define the new rule](https://help.salesforce.com/s/articleView?id=platform.fields_defining_field_validation_rules.htm&release=264.0.0&type=5 "Validation rules verify that the data a user enters in a record meets the standards you specify before the user can save the record. A validation rule can contain a formula or expression that evaluates the data in one or more fields and returns a value of “True” or “False”. Validation rules also include an error message to display to the user when the rule returns a value of “True” due to an invalid value.") based on the original rule.
5. Click **Save** to finish or **Save & New** to create additional validation rules.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note The detail page of a custom activity field doesn’t list associated validation rules. To edit the validation rule for a custom activity field, select the validation rule from Setup by entering Activities in the Quick Find box, then selecting **Activities** and choose **Task Validation Rules** or **Event Validation Rules**.

#### See Also

- [Define Validation Rules](https://help.salesforce.com/s/articleView?id=platform.fields_defining_field_validation_rules.htm&release=264.0.0&type=5 "Validation rules verify that the data a user enters in a record meets the standards you specify before the user can save the record. A validation rule can contain a formula or expression that evaluates the data in one or more fields and returns a value of “True” or “False”. Validation rules also include an error message to display to the user when the rule returns a value of “True” due to an invalid value.")
- [Validation Rules Fields](https://help.salesforce.com/s/articleView?id=platform.fields_validation_rules_fields.htm&release=264.0.0&type=5 "A list of fields and description for validation rules.")
- [Activate Validation Rules](https://help.salesforce.com/s/articleView?id=platform.fields_activating_field_validation_rules.htm&release=264.0.0&type=5 "How to activate and deactivate validation rules.")