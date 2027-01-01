---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7a8b6ce264f91187e42bf891beddd88cdb02d3c16c4430a19a74fe372831ce5
title: Install the Health Referral Analytics Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_referral_management_tableau_next_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_referral_management_tableau_next_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ab353d96e5db4fc18a137f563884440e99baf44e27e3e46560137e0bc613893
description: To create the data streams that power the Tableau Next dashboard, install the Health Referral Analytics data kit.
products:
  - Health
release: "264"
---
# Install the Health Referral Analytics Data Kit

To create the data streams that power the Tableau Next dashboard, install the Health Referral Analytics data kit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d105180e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105180e66 ">To install a data kit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105180e66 ">Data Cloud Admin permission set</td>

          </tr>
        </tbody>
      </table>

The data kit generates eight data stream bundles that feed the semantic and Tableau layers.

1. From Setup, find and select **Data Kits**.
2. Select the **Health Referral Analytics** data kit, and then select **Data Kit Deploy**.
3. Enter your org ID when prompted, and confirm the deployment.
4. In deployment history, confirm that all eight data stream bundles show a successful status.