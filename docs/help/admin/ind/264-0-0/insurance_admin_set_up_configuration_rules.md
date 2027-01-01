---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 121013b36e5e0b4881e543472887d0723c2b63754d658e1830ca89550f0ae03c
title: Set Up Configuration Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_set_up_configuration_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_configuration_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d615c0a2fbcf4b0ada5b6df92b59d868947ee64e5087ab47f9660b0b39667cb4
description: Define and invoke configuration rules when configuring products.
products:
  - Insurance
release: "264"
---
# Set Up Configuration Rules

Define and invoke configuration rules when configuring products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Digital Insurance Platform where Product Configurator is enabled with the Revenue Lifecycle Management add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d181985e70">Permission set</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Permission set" class="slds-cell-wrap" style="vertical-align:top;" headers="d181985e70 ">To set up configuration rules:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d181985e70 ">Product Configuration Rules
                Designer</td>

            </tr>
          </tbody>
        </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note Assign the Product Configurator permission set to allow users to execute rules from the Quotes UI at runtime.

## Create a Rule Library

Rule creation requires a rule library. This library stores and runs the rules in the rule engine.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Digital Insurance Platform where Product Configurator is enabled with the Revenue Lifecycle Management add-on</td></tr></tbody></table>

1. From the App Launcher, find and select **Rule Libraries**.
2. Click **New**.
3. Enter a name and API name for the rule library.
4. Select **Configurator** as the usage type.
5. Enter the context definition name. This is the developer name of the context definition that is extended from InsuranceContext. For example, InsuranceContext.
6. Save the changes.

## Activate a Rule Library Version

Use the rule library version to store and run rules in the rule engine.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Digital Insurance Platform where Product Configurator is enabled with the Revenue Lifecycle Management add-on</td></tr></tbody></table>

1. From the App Launcher, find and select **Rule Libraries**.
2. Click the rule library that contains the version you want to activate.
3. On the Related tab, click the rule library version that you want to activate.
4. In the global action menu, click **Activate**.

## Enable Configuration Rules

Grant users access to configuration rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Digital Insurance Platform where Product Configurator is enabled with the Revenue Lifecycle Management add-on</td></tr></tbody></table>

1. In Setup, in the Quick find box, find and select **Revenue Settings**.
2. Turn on **Set Up Configuration Rules**.