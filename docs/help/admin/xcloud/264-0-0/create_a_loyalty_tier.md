---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87fb92ebd6079a318f25fceae977d152f537e93acb1b7c1d76131d6de7ab6342
title: Create a Loyalty Tier
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/create_a_loyalty_tier.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.create_a_loyalty_tier.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c1725c790173be42a51efb8bf7023398cb9374ea9777f621d7c208fe11d49f6
description: Create a loyalty tier to categorize members based on their qualifying points.
products:
  - Loyalty Management
release: "264"
---
# Create a Loyalty Tier

Create a loyalty tier to categorize members based on their qualifying points.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

1. In the Loyalty Programs tab, open your program name.
2. On the Setup tab, open the tier group that you want to add the tier to.
3. Under Loyalty Tiers, click **New**.
4. Enter a name, description, and sequence number.
    
    The sequence number sets the tier’s rank. A higher number is a higher tier.
    
    If you want to use tiers as resources in conditions of loyalty program process rules, don’t use special characters in tier names.
5. Save your changes.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_important.png)

Important If you rename an existing tier, manually update the tier name in the associated Loyalty Member Tier object records. If you generated a tier assessment process, regenerate it.