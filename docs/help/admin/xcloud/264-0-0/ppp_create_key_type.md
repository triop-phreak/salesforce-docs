---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7539b4fd68631b8fae489c00195449c5148741aa2fda38c4e308a3cfaec9120
title: Create a Pricing Key Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ppp_create_key_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ppp_create_key_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30cf48ddc6c29a24e9f676e1d598db1591df9c37948484fa7572fdda133a3a6d
description: Create pricing key types that tell the system how to search for pricing rules.
products:
  - Manufacturing
release: "264"
---
# Create a Pricing Key Type

Create pricing key types that tell the system how to search for pricing rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions in Manufacturing Cloud, Automotive Cloud, and Consumer Goods Cloud, with <a href="https://help.salesforce.com/s/articleView?id=xcloud.ppp_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Confirm the editions, add-on licenses, and organization-level permissions required before you configure or use Penny Perfect Pricing.">required add-ons</a>.</td></tr></tbody></table>

A Pricing Key Type is a combination of key attributes used to search for specific pricing conditions. Most common keys (such as account, account hierarchy, and product) can be defined directly in the Anchor Type section. More flexible custom keys can be mapped using Key Attributes (up to 10 key attributes).

1. Create the Record.
    1. From the **App Launcher**, find and select **Pricing Key Type**, and then click **New**.
    2. Enter a **Name**.
    3. Select a **Context Definition** (for example, `AdvOrderSalesTxnContext__stdctx`).
    4. Optionally, search for and select an **Internal Organization Unit**.
    5. Click **Save** to create the pricing key type.
2. Configure Attributes in the Builder.
    1. Open the pricing key type record, and click the **Expression Set Versions** link to launch the Business Rules Engine builder.
    2. In the builder, configure the **Pricing Key Type** element card:
        
        - **Distribution Category:** Select the applicable distribution category (for example, All).
        - **Anchor Type:** Select the applicable checkboxes to define participating dimensions:
            - Consider Account And Account Hierarchy
            - Consider Product And Product Hierarchy
            - Consider Account Hierarchy Only
            - Consider Product Hierarchy Only
            - Consider Actionable List
            - Consider Internal Organization Unit
            - Consider Promotion
        - **Key Attribute Mapping:** Map each key attribute (Key 1 through Key 10) to its context attribute mapping tag. Click **Add Row** to add additional rows.
    3. Click **Save**, and then click **Activate** to make the key type available.