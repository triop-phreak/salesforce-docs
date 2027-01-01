---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2b82ef764ba29f9354bd1ffb1128f81f130be210973216e48074a31cad38abd
title: Restrict Activities Related to a Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_product_management_restrict_account_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_restrict_account_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41bd822a169eb955098dfd05afb43bbad3451834e74f5a072c506095c311e82a
description: Account-level product restrictions help organizations enforce business and regulatory requirements by preventing the detailing, sampling, or ordering of specific products at restricted accounts. Use this functionality to limit product interactions to the appropriate accounts, reducing compliance risks and supporting adherence to industry regulations.
products:
  - Life Sciences
release: "264"
---
# Restrict Activities Related to a Product

Account-level product restrictions help organizations enforce business and regulatory requirements by preventing the detailing, sampling, or ordering of specific products at restricted accounts. Use this functionality to limit product interactions to the appropriate accounts, reducing compliance risks and supporting adherence to industry regulations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51304e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51304e68 ">To create product account restrictions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51304e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The Life Science Product Account Restriction records only restrict interactions and activities for a product. They don't impact record-level visibility.

1. From the App Launcher, find and select **Life Science Product Account Restriction**, and click **New**.
2. Select the account that you want to create restrictions for.
3. Select the Life Science Marketable Product record or the product that you want to restrict interactions for.
4. If needed, select the territory in which product activities are restricted.
    
    When you select a territory, product activities are restricted only for the account in that specific territory. If no territory is selected, product activities are restricted for the account universally.
5. Save your changes.