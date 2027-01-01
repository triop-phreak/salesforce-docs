---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2aa0dcf371da8290966abcda09800df4a1ceddce2867d500d733a7501e551893
title: Create Record Types for Insurance Coexistence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_create_record_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_create_record_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49e86529a705c8b0c612412f25f836d8cda4b8da506349471566610dc4c869c1
description: Create unique record types for the Quote, Insurance Policy, and Claim objects to use in Digital Insurance workflows. Use the record types to customize record pages and build custom automations for Digital Insurance.
products:
  - Insurance
release: "264"
---
# Create Record Types for Insurance Coexistence

Create unique record types for the Quote, Insurance Policy, and Claim objects to use in Digital Insurance workflows. Use the record types to customize record pages and build custom automations for Digital Insurance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Digital Insurance, and Insurance CRM or the Insurance Industries and Insurance Industries Extension managed packages.</td></tr></tbody></table>

The Insurance managed package creates these record types for the Quote and Claim objects.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113560e65">Object</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d113560e68">Record Types</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113560e65 ">Quote</td>

          <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d113560e68 ">
            <ul>
              <li>Quote</li>

              <li>Small Group Quote</li>

              <li>Large Group Quote</li>

              <li>Group Cart</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d113560e65 ">Claim</td>

          <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d113560e68 ">P&amp;C Personal Lines</td>

        </tr>
      </tbody>
    </table>

For Digital Insurance, create unique record types for the Quote, Claim, and Insurance Policy objects. Make sure that the record types differ from those that the managed package creates and any record types that you created for custom workflows with the managed package or Insurance CRM.

#### See Also

- [Create Record Types](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&language=en_US)