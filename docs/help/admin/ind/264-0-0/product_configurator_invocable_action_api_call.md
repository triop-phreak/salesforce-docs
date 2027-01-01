---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4bd13458e23fa5446c5d5fbec9262e06f94039d6e6d2ae399d14510c5437de4
title: Use an API Call to Run the Run Config Rules Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_invocable_action_api_call.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_invocable_action_api_call.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc6fdf51c507129ae0476d7574af10c73ba4dbcf0285c87683caa2004cd26aba
description: Use an API call to run the Run Config Rules invocable action with the Hide/Disable, Message, or Recommend rule.
products:
  - Revenue Cloud
release: "264"
---
# Use an API Call to Run the Run Config Rules Action

Use an API call to run the Run Config Rules invocable action with the Hide/Disable, Message, or Recommend rule.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d216445e83">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d216445e83 ">To work with configuration rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d216445e83 ">Manage Configurator with Constraint Rules Engine</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d216445e83 ">To use the Run Config Rules invocable action:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d216445e83 ">Product Configuration Rules User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d216445e83 ">To use the <span>Revenue Cloud</span> REST API:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d216445e83 ">Product Configurator API User</td>

          </tr>
        </tbody>
      </table>

For information on the Run Config Rules invocable action, see [Run Config Rules Action](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/actions_obj_run_config_rules.htm) in the Revenue Cloud Developers Guide.

Use the Revenue Cloud REST API to send a POST request to this endpoint. `/services/data/v65.0/actions/standard/runConfigRules`

Use a JSON object for the request body with a top-level key named `inputs` that contains the method parameters, as in this example.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

```
{
  "inputs": [
    {
      "transactionId": "order or quote"
    }
  ]
}
```