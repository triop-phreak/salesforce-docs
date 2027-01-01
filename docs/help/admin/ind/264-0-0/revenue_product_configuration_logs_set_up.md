---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad659e09c78773add04d6fae7d5dae3222d33cc222b117dac62820952ecc5a0d
title: Set Up Product Configuration Logs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_product_configuration_logs_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_product_configuration_logs_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2287895a549a8e70ad75d4cf4b4c04a62c9737e46d9a6c7b0f7d6fec0664c3f
description: Set up configuration logs to monitor and troubleshoot product performance. Create a permission set with the Read and write configuration logs user permission and assign the permission set to users, then select values for Decision Explainer setup objects.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Product Configuration Logs

Set up configuration logs to monitor and troubleshoot product performance. Create a permission set with the Read and write configuration logs user permission and assign the permission set to users, then select values for Decision Explainer setup objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition_rca_only"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d168956e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d168956e79 ">To set up configuration logs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d168956e79 ">Product configuration Constraints Designer</td>

          </tr>
        </tbody>
      </table>

1. Create a permission set and assign it the Product Configuration User user license.
2. In the new permission set, enable the Read and write configuration logs user permission, and save.
3. Assign the new permission set to users.
4. From Setup, open Decision Explainer and enter values for setup objects.
5. For Application Subtype Definition and Business Process Type Definition, enter SolverPath for Label and Developer Name. For Application Usage Type, select **Explainability Service**.
    
    ![Application Subtype Definition tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_logs_application-subtype-definition.png)
6. For Explainability Action Definition, enter SolverPath for Label, Developer Name, and Business Process Type. Select **Industry Service Excellence** for Application Type, and enter SolverPath for Application Subtype. Select **Other** for Action Log Schema Type.
    
    ![Explainability Action Definition tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_logs_explainability_action_definition.png)
7. For Explainability Action Version, enter SolverPath for Label and Explainability Action Definition, and select **Active**.
    
    ![Explainability Action Version tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configurator_logs_explainability_action_version.png)

#### See Also

- [Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&type=5&language=en_US)