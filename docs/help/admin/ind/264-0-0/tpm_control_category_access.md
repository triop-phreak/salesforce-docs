---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 256f8fb82f83edb1924f869b53abfbd77d105e72e2b7cd59d7bf658b9b612261
title: Set Promotion Access Source for a Sales Organization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_control_category_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_control_category_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1289a2d1ea684d8448579cc373da76ba3146fba4ee53d3c4c9ef5803fb2a4461
description: Choose which promotion categories Trade Promotion Management uses when it checks Product Category Share access for Copy, Derive, and other create-from-existing-promotion flows.
products:
  - Consumer Goods
release: "264"
---
# Set Promotion Access Source for a Sales Organization

Choose which promotion categories Trade Promotion Management uses when it checks Product Category Share access for Copy, Derive, and other create-from-existing-promotion flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d10534e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10534e68 ">To set Promotion Access Source:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10534e68 ">TPM Master Data Admin permission set</td>

          </tr>
        </tbody>
      </table>

Promotion Access Source is configured on the sales organization record and supports two values:

 
| Value | Access Checks Use |
| --- | --- |
| **Product Share** | Categories on the promotion’s Promotion Product Share records (previous behavior). |
| **Effective Categories** | Categories in the promotion’s Effective Categories field (categories tied to products on the promotion). |

New sales organizations and sales organizations with no stored value use Product Share.

1. From the App Launcher, find and select **Sales Organizations**.
2. Open the sales organization to configure.
3. Click **Edit**.
4. In **Promotion Settings**, set **Promotion Access Source** to one of these values:
    - **Product Share** to keep the previous behavior.
    - **Effective Categories** to check access against the promotion’s effective categories.
5. Save your changes.

Repeat these steps for each sales organization that requires a different value. No data migration is required. The setting applies to subsequent access checks for promotions in that sales organization.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)

Important

Before you select **Effective Categories**, confirm that promotions have a current Effective Categories value. Standard promotion saves in the TPM UI and BO API keep that field current. If filter data is modified outside those processes, save or recalculate the promotion before you rely on Effective Categories for access checks. Product category share rules still apply in both modes. Users need the access level required by the operation for the categories being evaluated.