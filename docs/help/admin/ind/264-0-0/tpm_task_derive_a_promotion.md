---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8aea637fcec0297f5348bfa7a3bdf31378ee14b4daf6e4a6df2ccd6b4f4315c2
title: Derive a Promotion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_derive_a_promotion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_derive_a_promotion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6982b483039e5002914ba0cb26215e84245095472a54337333203017e94b39eb
description: You can derive only committed promotions. Child promotions that are derived from a promotion contain a parent link to the promotion from which they were derived.
products:
  - Consumer Goods
release: "264"
---
# Derive a Promotion

You can derive only committed promotions. Child promotions that are derived from a promotion contain a parent link to the promotion from which they were derived.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Advanced Promotions**.
    
    You can also derive a promotion from the Trade Calendar view.
2. On the Advanced Promotions page, select a committed promotion, and then click **Derive**.
3. Enter the required information.
    
    The field displayed depends on how your admin has configured the Derive Promotion workflow..
4. Save your changes.
    
    A promotion with its phase as Planning is created.

#### See Also

- [Create a Promotion Template](https://help.salesforce.com/s/articleView?id=ind.tpm_task_create_a_promotion_template.htm&release=264.0.0&type=5 "Create one promotion template and reuse the template with multiple promotions.")