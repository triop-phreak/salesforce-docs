---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8712e45e5f7bf95a0d96c13ff32001dcb780a8adc6992aee0dbb8e7bd4b7762
title: Set Up Tariff Comparison with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_set_up_tariff_comparison_ai_tools.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_set_up_tariff_comparison_ai_tools.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b83ea5d8ac1a6b75ce964c088271be75dba6c057ce7c48c6c4be72bfefeb47e
description: Use these steps to set up tariff comparison with Claude or Agentforce Vibes and the Salesforce CLI.
products:
  - Energy and Utilities
release: "264"
---
# Set Up Tariff Comparison with AI Tools

Use these steps to set up tariff comparison with Claude or Agentforce Vibes and the Salesforce CLI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Before you begin, confirm that Claude or Agentforce Vibes and the Salesforce CLI are installed and that the agent is connected to your org as an authenticated admin user with the required permissions. See [Requirements](https://help.salesforce.com/s/articleView?id=ind.energy_tariff_comparison_requirements.htm&release=264.0.0&type=5 "Before you set up tariff comparison with AI tools, confirm that your org has the required products, permissions, licenses, and a supported edition. You also need admin credentials, the Salesforce CLI, and an AI coding agent such as Claude Code or Agentforce Vibes to run the tariff-comparison-setup recipe.").

1. Read the org state and confirm prerequisites.
    
    Let the agent read the org state for Sales for Energy & Utilities Cloud, Tariff Comparison, permissions, pricing, and context service prerequisites before changing any configuration.
2. Turn on Sales for Energy & Utilities and Tariff Comparison.
    1. Let the agent turn on Sales for Energy & Utilities.
    2. Let the agent assign admin and standard-user permissions for tariff comparison operations.
    3. Let the agent configure sharing settings and validate Revenue Management dependencies.
    4. Let the agent turn on the tariff comparison feature under Sales for Energy & Utilities Cloud.
3. Configure the dependency stack.
    1. Let the agent configure the named credential, then set up the external service by using its API specification.
    2. Let the agent add the required fields and related lists to the Product page layout.
        
        **Product page layout - fields to add**
        
        - Availability Date
        - Based On
        - Configure During Sale
        - Discontinued Date
        - Display URL
        - End Of Life Date
        - Usage Model Type
        - Is Assetizable
        - Product Type
        - Specification Type
        - Sell only with other products
        - Unit of measure
        
        **Product page layout - related lists to add**
        
        - Categories
        - Inherited Attributes
        - Overridden Inherited Attributes
        - Product Selling Model Options
        - Parent Products
    3. Let the agent create the decision tables from templates or CSV.
    4. Let the agent activate the standard price book.
4. Verify the end state.
    
    Have the agent verify the feature toggles, user access, external integration, product and pricing data, and context and pricing prerequisites.
    
    - Sales for Energy & Utilities Cloud enabled
    - Revenue Management enabled
    - Salesforce Pricing enabled
    - Quote settings enabled
    - Order settings enabled
    - Context Service enabled
    - Product Record Types created
    - Activate Order permission set created
    - Product Specification Types and record type created
    - Tariff Comparison enabled
    - Admin and standard-user permissions assigned
    - Sharing settings validated
    - Named credential and external service tested
    - Distribution Area field visible where required
    - Decision tables created and active
    - Price book active
    - Digital Experience enabled
    - Standard User profile created
    - Standard User created and required permission set assigned
    - Integration user created and required permission set assigned
    - Named credentials and external service setup done