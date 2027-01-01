---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f02e8e19a817c707c11d95bca2c6b022f8b2dc509f89a2bebbddefb5bebaff99
title: Default and Advanced Modes in the Condition Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/default_and_advanced_modes_in_the_condition_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.default_and_advanced_modes_in_the_condition_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c619749326f2e7b08768f4d2752e4553a87d0e358a4243a7af88bb82fd38f9a3
description: "The condition element in expression sets has two modes: default and advanced. When you add a condition element to an expression set, the condition opens in the default mode. The default mode has a no-code user interface to build your condition expression. You can also switch to the Advanced mode in the condition element to enter your expression manually."
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Default and Advanced Modes in the Condition Element

The condition element in expression sets has two modes: default and advanced. When you add a condition element to an expression set, the condition opens in the default mode. The default mode has a no-code user interface to build your condition expression. You can also switch to the Advanced mode in the condition element to enter your expression manually.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

To add a condition to an expression set, open the expression set in the Expression Set Builder, click ![add element.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/add_element_icon.png), and then select **Condition**.

The condition element opens in default mode.

## Default Mode

Select a condition requirement from the dropdown menu.

![condition requirement selection in conditional group element.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/conditional_group_requirements.png)

To add more conditions to the conditional group, click **Add Condition**.

![Click add condition to add more conditions.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/add_condition.png)

In the Resource field, select a variable or a constant from the list of resources that you created for the expression set. Next, select an operator, and then enter a value for the variable or the constant that you selected.

## Advanced Mode

To switch to the Advanced mode, click the show actions menu for the condition, and then select **Switch to Advanced Mode**.

![Switch to advanced mode](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/advanced_mode.png)

The advanced mode automatically converts the selections you made in the default mode to an expression. If needed, you can manually modify the expression.

![manual expression in advanced mode.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/advanced_mode_manual_expression.png)