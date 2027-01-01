---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 596a59b5dfe7fbd2d596421fbeb9eff95ca968f84f428657a191b237cf82c38a
title: Manage a Communication Capping Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_manage_cc_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_manage_cc_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccfc379939f4cb5582e24bd0141c9a9d9c45b2b04f26b872c553039c517c7df4
description: Each organization is limited to one active communication capping configuration in Data Cloud. If you want to modify the dimensions in a communication capping configuration, create another communication capping configuration. To create another one, you must disable the active communication capping configuration.
products:
  - Data 360
release: "264"
---
# Manage a Communication Capping Configuration

Each organization is limited to one active communication capping configuration in Data Cloud. If you want to modify the dimensions in a communication capping configuration, create another communication capping configuration. To create another one, you must disable the active communication capping configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d34376e58">Permission Sets Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34376e58 ">To use Communication Capping:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34376e58 ">
              <p>Any one of these permission sets:</p><a name="c360_a_manage_cc_config__ul_jjg_cpm_d2c"><!-- --></a>
              <ul id="c360_a_manage_cc_config__ul_jjg_cpm_d2c">
                <li>Data Cloud Architect</li>

                <li>Data Cloud Activation Manager</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

To disable a communication capping configuration, remove any active activation targets mapped to it.

1. In Data Cloud, click **Communication Capping**.
2. Disable or enable a communication capping configuration using the dropdown menu next to it, or open it and click Disable or Enable.