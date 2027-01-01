---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aedcef0c2f273a129b184843bb2572c2839eaf96365f30691b46a30eb30749cc
title: Set Up Business Rules Engine for Product Configurator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_set_up_business_rules_engine.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_set_up_business_rules_engine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35f697aceff6d06ee865fed71f9fc9ca1f58c9a47c039baed04c1b2cb88804a9
description: Before you define product configuration rules by using Business Rules Engine, set up Business Rules Engine for Product Configurator.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Business Rules Engine for Product Configurator

Before you define product configuration rules by using Business Rules Engine, set up Business Rules Engine for Product Configurator.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23393e83">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23393e83 ">To set up Business Rules Engine for Product Configurator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23393e83 ">Product Configuration Rules Designer permission set</td>

          </tr>
        </tbody>
      </table>

## Create a Rule Library

Rule creation requires a rule library to store and run rules in Business Rules Engine.

Before you create a rule library, [select a default pricing procedure on the Revenue Settings page](https://help.salesforce.com/s/articleView?id=ind.pricing_set_default_pricing_procedure.htm&language=en_US). This pricing procedure uses a context definition that's extended from the SalesTransactionContext context definition.

1. From the App Launcher, find and select **Rule Libraries**.
2. Click **New**.
3. Enter a name and API name for the rule library.
4. Select **Configurator** as the usage type.
5. Enter the developer name of the extended SalesTransactionContext context definition that's configured for your default pricing procedure on the Revenue Settings page.
6. Save your changes.
7. Go to the Rule Library Versions related list and open the version that you want to activate.
8. From the action dropdown, click **Activate**.
9. Refresh the page.
    
    The rule library version is now activated.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If you change the extended SalesTransactionContext context definition used by your default pricing procedure, create a new rule library with the latest context definition, or create a rule library version.

## Enable Configuration Rules with Business Rules Engine

Grant users the access to set up product configuration rules by using Business Rules Engine.

1. From Setup, in the Quick find box, enter Revenue Settings, and then select **Revenue Settings**.
2. Turn on Set Up Configuration Rules with Business Rules Engine.

## Create Transaction Processing Type Records for Business Rules Engine

Create a transaction processing type and specify StandardConfigurator as the rule engine.

See [Define Rules Engine with Transaction Processing Types](https://help.salesforce.com/s/articleView?id=ind.product_configurator_specify_which_rule_engine_to_use.htm&language=en_US).

This completes the setup of Business Rules Engine for Product Configurator. To learn about creating product configuration rules by using Business Rules Engine, see [Define Configuration Rules with Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.product_configurator_configuration_rules.htm&release=264.0.0&type=5 "When you configure products for sale, make sure that all your products have valid attributes and are compatible with other products in the offering. With configuration rules, make sure that the product configuration aligns with the business needs and standards and that your sales reps select the right set of products.").

This completes the setup for Product Configurator. To proceed with the rest of the Revenue Cloud setup, see [Set Up Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.set_up_revenue_cloud.htm&language=en_US).