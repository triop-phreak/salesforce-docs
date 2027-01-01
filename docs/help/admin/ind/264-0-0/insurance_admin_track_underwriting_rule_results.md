---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d67726eedcfe233e109c573f96ae106f6fb82179bd1b0b975fc874dae5c5ea0d
title: Track the Results of Underwriting Rule Evaluations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_track_underwriting_rule_results.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_track_underwriting_rule_results.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b1ce2d3b5628fb6f69f540ebdfe6c131f7756ae2cfd467e7c7b24a903283fda
description: View the history of underwriting rule execution on the Stage Transition Underwriting Evaluations page.
products:
  - Insurance
release: "264"
---
# Track the Results of Underwriting Rule Evaluations

View the history of underwriting rule execution on the Stage Transition Underwriting Evaluations page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Digital Insurance Platform</td></tr></tbody></table>

Before you review the rule evaluation results, enable the Stage Transition Underwriting Evaluations tab.

1. Enable the Stage Transition Underwriting Evaluations tab.
    1. From Setup, in the Quick Find box, enter users and then select **Profiles**.
    2. Select the **Edit** link next to the custom profile that you want to update.
    3. Scroll down to Tab Settings and select **Default On** for Stage Transition Underwriting Evaluations.
2. From the App Launcher, find and select **Stage Transition Underwriting Evaluations**.
3. Review rule evaluation details including the reference object, evaluation result, date and time, state transition, and the engine type used for evaluation.
    
    For rules that use Constraint Rules Engine, evaluation records include line item details showing which items were evaluated successfully. Line item details include the line item record ID, product ID, custom product name, and product instance identifier.