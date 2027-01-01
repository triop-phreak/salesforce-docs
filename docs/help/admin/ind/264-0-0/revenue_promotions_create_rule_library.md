---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 849101f0732143c1ecf4d9526b9297fa69caa0036ab001caebea6a484362b185
title: Create a Rule Library for Promotions in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_promotions_create_rule_library.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_create_rule_library.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93474d3eeb8341a1cf1658cb2f314fff7ce4fbde27539467edff26e0323c05a7
description: A rule library maps context definition tags to the fields used to define promotions and eligibility criteria. Create a rule library for your pricing designers to use when they create promotions.
products:
  - Revenue Cloud
release: "264"
---
# Create a Rule Library for Promotions in Revenue Cloud

A rule library maps context definition tags to the fields used to define promotions and eligibility criteria. Create a rule library for your pricing designers to use when they create promotions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

- **[Rule Library Mappings](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_rule_library_mapping.htm&release=264.0.0&type=5)**  
    Map these mapping names to the tags in the default SalesTransactionContext context definition.

## Turn On Global Promotion Management Settings for Revenue Cloud

Revenue Cloud uses Global Promotion Management capabilities when your users design and apply promotions. Before you create a rule library, turn on the required settings.

1. [Turn on Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service_turn_on_context_service.htm&type=5&language=en_US)
2. [Turn on Global Promotions Management](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_enable.htm&type=5&language=en_US)
3. [Turn on Promotion Evaluation and Execution](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_eval_enable.htm&type=5&language=en_US)
4. To use promotions for bundled products, [in Global Promotions Management Settings, turn on Product Catalog Management](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_pcm_enable.htm&type=5&language=en_US).

### Create a Rule Library

After you turn on the required Global Promotions Management settings, create a rule library.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d116053e192">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d116053e192 ">To create a rule library:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d116053e192 ">Context Service Admin permission set</td>

              </tr>
            </tbody>
          </table>

1. From the App Launcher, find and select **Rule Libraries**.
2. Click **New**.
3. Enter a name and an API name.
4. For Context Definition Name of first default version, enter the API name of your [extended sales transaction context definition](https://help.salesforce.com/s/articleView?id=ind.qocal_extend_and_use_sales_transaction_context_definition.htm&type=5&language=en_US).
    
    Use the same context definition in your transaction pricing procedure.
5. For Usage Type, select **Promotions with Revenue Cloud**.
6. Save your changes.
7. In the Rule Library Versions list, click the name of your rule library.
8. For each required mapping, perform these steps.
    
    1. In the Custom Tag Mapping section, click **New**.
    2. Select a mapping name, and then select its context tag.
    3. Save your changes.
    
    See [Rule Library Mappings](https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_create_rule_library.htm&release=264.0.0&type=5 "A rule library maps context definition tags to the fields used to define promotions and eligibility criteria. Create a rule library for your pricing designers to use when they create promotions.").
9. Activate the rule library. After your rule library is ready, share its name with pricing designers who create promotions.