---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 419fd60368e1325c3876bcc06a589803bf5b1d0e5fedfff8eb1132f49a2fe4dc
title: Check Your First Lookup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_check_first_lookup.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_check_first_lookup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e082defd9607afc51e376df7e96f2c93e4b452a4fc8075437421d420bf5e6f1
description: Look up a known record to verify that the data graph returns what you expect.
products:
  - Data 360
release: "264"
---
# Check Your First Lookup

Look up a known record to verify that the data graph returns what you expect.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d27402e69">User Permission Set
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27402e69 ">To look up a data graph:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27402e69 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. Confirm that **Status** is Active.
2. Use one primary-object key that you know exists in Data 360.
3. Confirm that the primary record returns.
4. Confirm that each related node you care about is populated.

If a related node is empty, see [Related Object Updates](https://help.salesforce.com/s/articleView?id=data.c360_a_dg_related_object_updates.htm&release=264.0.0&type=5 "Each related object joins your data graph as a child record, a shared lookup, or a peer match. The relationship type determines how and when the object updates.").