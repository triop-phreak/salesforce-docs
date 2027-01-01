---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecb347b046658b2aad1c6354aa2876c7693a6d6097d82c924764466c80974c77
title: Enable Non-Primary-Key Lookups with Secondary lookup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_enable_nonpk_sec_lookup_dg.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_enable_nonpk_sec_lookup_dg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5c74d9af5678fcc50e9582e7bb6ad23fd81628db9e99d873c01fd4ab95d54bc
description: Select up to three text or number fields on your data graph's participating data model objects (DMOs) to enable non-primary-key lookups. After you save the data graph, Data 360 builds secondary lookup on the selected fields and keeps them refreshed as source data changes.
products:
  - Data 360
release: "264"
---
# Enable Non-Primary-Key Lookups with Secondary lookup

Select up to three text or number fields on your data graph's participating data model objects (DMOs) to enable non-primary-key lookups. After you save the data graph, Data 360 builds secondary lookup on the selected fields and keeps them refreshed as source data changes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in:</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in:</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d72884e78">User Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72884e78 ">To enable secondary lookup in data graphs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72884e78 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before You Begin

- Choose fields that are highly selective (typically unique per record), such as email address or mobile phone number. Fields with many duplicates, such as last name, return many records instead of a single match, so they aren't a good fit.
- You can't remove the secondary lookup role from a field after you save the data graph, so choose your fields carefully.

To enable non-primary-key lookups for your data graph using secondary lookups:

![Data Graph Secondary Lookup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/sec_lookup.png)

1. In Data 360, go to the **Data Graphs** tab.
2. Open the data graph you want to configure, or create a new data graph.
3. Select the participating DMO that contains the field you want to index.
4. Click the dropdown menu next to the field and click **Set as Secondary Lookup**.
5. Repeat for other participating DMOs, up to three total secondary-lookup fields per data graph.
6. Click **Save and Build.**