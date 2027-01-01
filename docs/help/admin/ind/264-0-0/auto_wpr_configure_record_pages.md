---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ebe7ef195cd89a0577086412867a3cd18f9431f14f450ec181d97390b85a054b
title: Configure Record Pages for Warranty Parts Return
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_wpr_configure_record_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_wpr_configure_record_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94f3029b9650abd3032a75b714f27821c96b92e0961c8753e8ad9e92adb478d6
description: Add Action Launcher to the Account record page and service request attributes to the Case record page so that users can start and review Warranty Parts Return requests.
products:
  - Automotive
release: "264"
---
# Configure Record Pages for Warranty Parts Return

Add Action Launcher to the Account record page and service request attributes to the Case record page so that users can start and review Warranty Parts Return requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d145026e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145026e73 ">To customize Lightning record pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145026e73 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d145026e73 ">To add Action Launcher to a record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d145026e73 ">Industry Service Excellence</td>

          </tr>
        </tbody>
      </table>

Add Action Launcher to the Account record page, and then add service request attributes to the Case record page.

1. From Setup, open **Object Manager**, and then select **Account**.
2. Click **Lightning Record Pages**, and then select the Account record page that users open.
3. Click **Edit**.
4. From the **Components** panel, add **Action Launcher** to the page.
5. In the component properties, set **Action Launcher Configuration** to **Unified Catalog**.
6. Save and activate the record page.
7. Add service request attributes to the Case record page.
    1. In **Object Manager**, select **Case**.
    2. Click **Lightning Record Pages**, and then select the Case record page that users open.
    3. Click **Edit**.
    4. From the **Components** panel, add **ECM Service Catalog Attributes** to the page.
    5. Save and activate the record page.