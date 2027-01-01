---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c22425d57c9790e10e0a758ecc8a869462bce77225c2f226d99fe9eed21b74f
title: Set Up Personalized Promotion Target Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_set_up_personalized_promotion_target_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_set_up_personalized_promotion_target_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c18f066cf812d22e3f1446ca24c1ee7ba2387ac701f2e80fcb2bfd7d25a6da80
description: Enable Scoring Framework and configure the required permissions and data settings before generating personalized promotion targets by using Predictive AI in Salesforce.
products:
  - Loyalty Management
release: "264"
---
# Set Up Personalized Promotion Target Generation

Enable Scoring Framework and configure the required permissions and data settings before generating personalized promotion targets by using Predictive AI in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management and Data Cloud</td></tr></tbody></table>

1. [Enable Scoring Framework](https://help.salesforce.com/s/articleView?id=ind.enable_scoring_framework.htm&type=5&language=en_US).
2. [Assign the AI Accelerator with Scoring Framework permission set license](https://help.salesforce.com/s/articleView?id=ind.assign_admin_and_user_permission_sets.htm&type=5&language=en_US).
3. Assign these permission sets to admins.
    
    - Data Cloud Architect
    - Data Cloud User
    - CRM Analytics Plus Admin
    - Loyalty Management
    - Personalization Admin
4. [Install the Loyalty Management Data kit based on your license](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_data_cloud_bundle.htm&type=5&language=en_US).
5. Manually map these fields from the TransactionJournal object to the LoyaltyTransactionJournalDmo data model object.
    
    - ssot\_\_SalesOrderProductId\_\_c
    - ssot\_\_TransactionQuantityUOM\_\_c
    
    See [Manage Data 360 Objects and Field Mappings](https://help.salesforce.com/s/articleView?id=data.c360_a_delete_data_model_object.htm&type=5&language=en_US).
6. Turn on [Personalized Promotions Rule Configuration](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_enable.htm&type=5&language=en_US).
    
    The New Personalized Promotion button appears on loyalty program record pages. It starts the promotion setup flow with an additional personalization step, and uses predicted target values in the Configure Promotion Template screen.