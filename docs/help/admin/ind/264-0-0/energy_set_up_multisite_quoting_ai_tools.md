---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a51a84eb113016579697b4ae7f339addf66a5076710009ca9fc0bfe02f3a2a34
title: Set Up Multisite Quote with AI Tools
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_set_up_multisite_quoting_ai_tools.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_set_up_multisite_quoting_ai_tools.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fdf0f6cc5619f7e99f44c1268ec36fec8fff91ba3012e4f6bea49bb3a2a9131f
description: Use these steps to set up multisite quoting with Claude or Agentforce Vibes and the Salesforce CLI.
products:
  - Energy and Utilities
release: "264"
---
# Set Up Multisite Quote with AI Tools

Use these steps to set up multisite quoting with Claude or Agentforce Vibes and the Salesforce CLI.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Before you begin, confirm that Claude or Agentforce Vibes and the Salesforce CLI are installed and that the agent is connected to your org as an authenticated admin user with the required permissions. See [Requirements](https://help.salesforce.com/s/articleView?id=ind.energy_multisite_quoting_requirements.htm&release=264.0.0&type=5 "Before you set up multisite quoting with AI tools, confirm that your org has the required products, permissions, licenses, and a supported edition. You also need admin credentials, the Salesforce CLI, and an AI coding agent such as Claude Code or Agentforce Vibes to run the configure-eu-cloud-multisite recipe.").

1. Read the org state and confirm prerequisites.
    
    Let the agent read the org state for Sales for Energy & Utilities Cloud, Multisite Quoting, permissions, pricing, and context service prerequisites before changing any configuration.
2. Turn on Sales for Energy & Utilities and Multisite Quoting.
    1. Let the agent turn on Sales for Energy & Utilities Cloud.
    2. Let the agent assign admin and standard-user permissions for multisite quoting operations.
    3. Let the agent configure sharing settings and validate Revenue Management dependencies.
    4. Let the agent turn on the multisite quoting feature under Sales for Energy & Utilities Cloud.
3. Configure the dependency stack.
    1. Let the agent add the required fields and related lists to the Product page layout, create product record types and their supporting permission set, then create the decision tables from templates or CSV.
    2. Let the agent add a constraint engine status field to the relevant quote and order objects, and grant the admin access to the field.
    3. Let the agent activate the standard price book.
    4. Let the agent extend and configure the Sales Transaction Context Definition, update revenue settings, and refresh the context definition. Configure the product discovery context path.
4. Configure and publish the Multisite Quoting screen flow.
    
    Add the Opportunity Product Recipients related list to the Opportunity object layout.
5. Verify the end state.
    
    Have the agent verify the toggles, access, integration, data, context, procedures, and flow launch.
    
    - Sales for Energy & Utilities enabled
    - Multisite Quoting enabled
    - External Pricing enabled
    - Salesforce Pricing enabled
    - Quote settings enabled
    - Order settings enabled
    - Context service enabled
    - Standard user setup
    - Admin and standard-user permissions assigned
    - Sharing settings validated
    - Product page updated with required fields and related lists
    - Decision tables created and active
    - Quote/Order objects configured with a custom field
    - Price book active
    - Sales transaction context extended, mapped, and activated
    - Product discovery context definition is configured
    - Revenue settings updated
    - Opportunity layout updated with related list
    - Standard user created and required permission set assigned