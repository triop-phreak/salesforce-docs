---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 334fb155cd250d6eba74b677dda4d5b56ee7e39ab7bbf1e911fda8a35a3e48a2
title: Create a Data 360 Loyalty Activation Target
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_audiences_activation_target.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_audiences_activation_target.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 073dae87f232e130a6e4a9febb82d03203e726959f0e6aebe4ccf0058ff33a5c
description: To publish segments for use with Loyalty Cloud, create an activation target in Data 360. You can create one activation target for Salesforce.
products:
  - Data 360
release: "264"
---
# Create a Data 360 Loyalty Activation Target

To publish segments for use with Loyalty Cloud, create an activation target in Data 360. You can create one activation target for Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d167094e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167094e72 ">To create an activation target</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167094e72 ">
              <p>One of these permission sets: </p>
              <ul>
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. On the Activation Targets tab, click **New**.
2. Select Data 360 (Loyalty), and click **Next**.
3. Enter a name and an optional description.
    1. Select the data space you want to associate your activation target with.
        
        Each data space can have only one Data Cloud Loyalty activation target.
    2. Click **Save**.

Your Data 360 Loyalty activation target is created.

When you activate a DMO, the subsequent DMO activations are upserts of modified records and don’t change the unmodified older records.