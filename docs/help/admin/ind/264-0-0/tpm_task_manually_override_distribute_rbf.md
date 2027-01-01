---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27a9b5804a78f380d2cc28abc79265843b0a3e198f92b85d2027270caac36d55
title: Override a Distributed Rate-Based Fund
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_manually_override_distribute_rbf.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_manually_override_distribute_rbf.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b05f948b577509409f4ecec288057b17bbc6a0f9880f9359a8d07b52d8a7412
description: If the rate-based fund (RBF) rates for an account within a customer hierarchy differ from the other accounts in the hierarchy, you can override the rate. Overriding the RBF rate is possible only if the Manual Override check box is selected for the parent RBF.
products:
  - Consumer Goods
release: "264"
---
# Override a Distributed Rate-Based Fund

If the rate-based fund (RBF) rates for an account within a customer hierarchy differ from the other accounts in the hierarchy, you can override the rate. Overriding the RBF rate is possible only if the Manual Override check box is selected for the parent RBF.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note If you override the rate of a child RBF, the manually edited rates aren’t overwritten by parent RBF even if the parent RBF is distributed again because the system detaches the child RBF from the parent RBF.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38092e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38092e69 ">To override an RBF fund:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38092e69 ">CGCloud Key Account Manager</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Rate-based Fundings**.
2. Click the RBF record to override.
3. Change the required rates and save your changes.