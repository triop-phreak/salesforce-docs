---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7161476b014f3ab7ad401b770e7e378c1b89e0b6c8c11dddae5a9ac153d1dac0
title: Configure Record Pages for Warranty Parts Return
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_wpr_configure_record_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_wpr_configure_record_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8238b97430b1fc84b71298a874f97471da8c4ce088c2eac261211c21e67ca4a
description: Add Action Launcher to the Account record page and service request attributes to the Case record page so that users can start and review Warranty Parts Return requests.
products:
  - Manufacturing
release: "264"
---
# Configure Record Pages for Warranty Parts Return

Add Action Launcher to the Account record page and service request attributes to the Case record page so that users can start and review Warranty Parts Return requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d48625e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48625e80 ">To customize Lightning record pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48625e80 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d48625e80 ">To add Action Launcher to a record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d48625e80 ">Industry Service Excellence</td>

          </tr>
        </tbody>
      </table>

Add Action Launcher to the Account record page, and then add service request attributes to the Case record page.

1. Add Action Launcher to the Account record page.
    1. From Setup, open **Object Manager**, and then select **Account**.
    2. Click **Lightning Record Pages**, and then select the Account record page that users open.
    3. Click **Edit**.
    4. From the **Components** panel, add **Action Launcher** to the page.
    5. In the component properties, set **Action Launcher Configuration** to **Unified Catalog**.
    6. Save and activate the record page.
2. Add service request attributes to the Case record page.
    1. In **Object Manager**, select **Case**.
    2. Click **Lightning Record Pages**, and then select the Case record page that users open.
    3. Click **Edit**.
    4. From the **Components** panel, add **ECM Service Catalog Attributes** to the page.
    5. Save and activate the record page.