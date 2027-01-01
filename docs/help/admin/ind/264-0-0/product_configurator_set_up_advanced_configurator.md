---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 421b8365fe2272c05af3356ff869cc1b6e6ec79c18f3cc5067cd3a7d28f6c371
title: Enable Constraint Rules Engine and Create Transaction Processing Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_set_up_advanced_configurator.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_set_up_advanced_configurator.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88a3be3d541efdbe9a2d75bac8070c0cd5b6660962a34edbcfd11f2daffec2d1
description: Enable rule designers to create advanced configuration rules and constraints with the Constraint Rules Engine, in either Constraint Builder or Constraint Studio.
products:
  - Revenue Cloud
release: "264"
---
# Enable Constraint Rules Engine and Create Transaction Processing Types

Enable rule designers to create advanced configuration rules and constraints with the Constraint Rules Engine, in either Constraint Builder or Constraint Studio.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90389e78">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90389e78 ">To set up Constraint Rules Engine: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90389e78 ">Product Configuration Constraints Designer permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

Constraint Rules Engine services aren’t available in Government Cloud. For more information, contact your Salesforce account executive.

Constraint Studio is built into Product Catalog Management (PCM). You create constraints and rules directly against the products, product classes, bundles, and attributes that you've already defined in PCM. In Constraint Builder, you can use Constraint Modeling Language (CML) code to create constraints and rules.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note You can use only one of Constraint Builder and Constraint Studio at a time. To turn on Constraint Studio, first turn off the setting for Constraint Builder. To turn on Constraint Builder, turn off the setting for Constraint Studio.

## Enable Constraint Builder

Grant users the access to set up product configuration rules and constraints in Constraint Builder.

1. From Setup, in the Quick find box, enter Revenue Settings, and then select **Revenue Settings**.
2. Turn on Set Up Configuration Rules and Constraints with Constraints Engine.

To learn about creating rules and constraints by using Constraint Builder, see [Use Constraint Builder With Constraint Rules Engine](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_builder.htm&release=264.0.0&type=5 "Use Constraint Builder to create constraint models that manage complex configuration and validation for your products. Constraint models describe real-world entities and define their relationships with one another. Constraint Builder uses constraints in addition to if-then rules to customize complex products quickly and accurately.").

## Enable Constraint Studio

Grant users the access to set up product configuration rules and constraints in Constraint Studio.

1. From Setup, in the Quick find box, enter Revenue Settings, and then select **Revenue Settings**.
2. Select a context definition in Context Definition for Constraint Model.
3. Turn on Constraint Studio.

To learn about creating rules and constraints by using Constraint Studio, see [Use Constraint Studio](https://help.salesforce.com/s/articleView?id=ind.product_configurator_constraint_studio.htm&release=264.0.0&type=5 "Constraint Studio is a workspace for defining the constraints and rules that control how your sales reps configure products in quotes and orders. Constraint Studio is built into Product Catalog Management (PCM) and compiles your constraints and rules into a single constraint model, which the Constraint Rules Engine then uses to validate product configurations.").

## Create Transaction Processing Type Records for Constraint Rules Engine

Create a transaction processing type and specify AdvancedConfigurator as the rule engine.

See [Define Rules Engine with Transaction Processing Types](https://help.salesforce.com/s/articleView?id=ind.product_configurator_specify_which_rule_engine_to_use.htm&release=264.0.0&type=5 "Create Transaction Processing Type records to define the rules engine that you want to use to process configuration rules. Then, specify the default transaction processing type on the Revenue Settings page.").

After you create a transaction processing type, [set up context definitions](https://help.salesforce.com/s/articleView?id=ind.product_configurator_set_up_constraint_engine_context_definitions.htm&release=264.0.0&type=5 "Update the extended SalesTransactionContext context definition and set up a custom asset context definition.").