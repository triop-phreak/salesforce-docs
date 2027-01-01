---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0049925e3f11f7cbe5c6004cf3c69c25f480373fb03868dc358d89f24fa7fef1
title: How Are Identification Documents, Other Assets, Liabilities, Goals, and Revenue Modeled in Financial Services Cloud?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_model_other_financials.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_other_financials.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dda90bd4f6941e21784e1845e296c20667501a41b5b034ce71ee65f9fe20ed7d
description: Custom objects are used to represent other assets, liabilities, and goals. In the individual model, these objects are related to the account object.
products:
  - Financial Services
release: "264"
---
# How Are Identification Documents, Other Assets, Liabilities, Goals, and Revenue Modeled in Financial Services Cloud?

Custom objects are used to represent other assets, liabilities, and goals. In the individual model, these objects are related to the account object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d281314e70">Object</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d281314e73">Standard or Custom</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d281314e76">Represents</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d281314e79">Record Types</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d281314e70 ">Assets and Liabilities</td>

          <td data-label="Standard or Custom" class="slds-cell-wrap" style="vertical-align:top;" headers="d281314e73 ">Custom</td>

          <td data-label="Represents" class="slds-cell-wrap" style="vertical-align:top;" headers="d281314e76 ">Assets, such as real estate or collectibles, and liabilities, such as a mortgage,
            that are not otherwise represented in the financial account.</td>

          <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d281314e79 ">
            <ul>
              <li>Asset</li>

              <li>Liability</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d281314e70 ">Financial Goal</td>

          <td data-label="Standard or Custom" class="slds-cell-wrap" style="vertical-align:top;" headers="d281314e73 ">Custom</td>

          <td data-label="Represents" class="slds-cell-wrap" style="vertical-align:top;" headers="d281314e76 ">A person’s financial goal, such as retirement or home purchase.</td>

          <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d281314e79 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d281314e70 ">Identification Document</td>

          <td data-label="Standard or Custom" class="slds-cell-wrap" style="vertical-align:top;" headers="d281314e73 ">Custom</td>

          <td data-label="Represents" class="slds-cell-wrap" style="vertical-align:top;" headers="d281314e76 ">Details of documents used to verify the identity of a person.</td>

          <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d281314e79 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d281314e70 ">Revenue</td>

          <td data-label="Standard or Custom" class="slds-cell-wrap" style="vertical-align:top;" headers="d281314e73 ">Custom</td>

          <td data-label="Represents" class="slds-cell-wrap" style="vertical-align:top;" headers="d281314e76 ">Revenue generated from operating a person’s financial account or by offering
            advisory services.</td>

          <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d281314e79 ">&nbsp;</td>

        </tr>
      </tbody>
    </table>