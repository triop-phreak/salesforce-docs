---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be87513c1882f07017f29087f094700d63a4eca4cd61a78729132d47cc01fc46
title: Create a Benefit Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/create_a_loyalty_benefit_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.create_a_loyalty_benefit_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b38bbe4685ba6bbb2d2e7085f50aba7592301cf06d83b8b07aa09b5ca6c0a10
description: Benefit Type groups benefits created under the benefit type.
products:
  - Loyalty Management
release: "264"
---
# Create a Benefit Type

Benefit Type groups benefits created under the benefit type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

Before you create a Loyalty Benefit Type for your loyalty program, create benefit categories in the Loyalty Benefit Type object.

1. In the Loyalty Programs tab, select your loyalty program.
2. On the Setup tab, click **Benefit Types**.
3. In the Benefit Types, click **New**.
4. Enter a name and description.
5. In the Process Type, select **Loyalty**.
6. Select the category for the benefit type.
    
    Picklist values for Category aren’t provided by default. Based on the requirements of the organization, admins must add picklist values for the field in Object Manager.
7. Save your changes.