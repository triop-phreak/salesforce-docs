---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dcd50c1844598525515bfef4361086791c4aa65042de302e35840cd9af9206e2
title: Validate and Publish the Constraint Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_constraint_studio_validate_and_publish.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio_validate_and_publish.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ea59a910a4ddc64b20916e15af3d11cc06df2955c255a508b9019a80cdce541
description: Review everything defined in the constraint model and publish the model to put your activated rules and constraints into effect.
products:
  - Revenue Cloud
release: "264"
---
# Validate and Publish the Constraint Model

Review everything defined in the constraint model and publish the model to put your activated rules and constraints into effect.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d72256e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72256e81 ">To publish a constraint model in Constraint Studio:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72256e81 ">Product Configuration Constraints Designer permission set</td>

          </tr>
        </tbody>
      </table>

Publishing compiles your activated rules and constraints into the constraint model that the Constraint Rules Engine uses to guide product configuration at run time. Before you publish, review what the model contains.

## Review the Model

1. From the Product Catalog Management app's Home page, click **Constraint Model Globals**.
2. On the Constraint Model Globals page, select the **Constraint Model Globals** tab.
    
    The tab shows everything defined in the model.
    
    - Globals: The global constants and variables defined for the model.
    - Transaction Rules: The transaction-scope and group-scope rules.
    - Products and Product Classes: The products, bundles, and product classes that have rules defined, and the variables defined for them.
3. Review the definitions in the model.
    
    To find a rule, product, product class, variable, or value, use the search bar.

## Validate and Publish

1. Click **Validate** to check the model, and fix any rule errors or synchronization errors with Product Catalog Management.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note Before you publish, make sure the validation is successful.
2. Click **Save & Publish**.
    
    The model compiles every activated rule and constraint, and they take effect.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Only activated rules and constraints are published. Rules and constraints that aren't activated are excluded from the published model. You can add or edit rules while the model is published, but your changes take effect only after you republish the model.