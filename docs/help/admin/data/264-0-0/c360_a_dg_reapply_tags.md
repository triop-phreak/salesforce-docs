---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0d46f1977c1ba49ca56054b126a8f491f8a0457f5b29883d695c21db249c422
title: Reapply Tags for a Data Graph
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_dg_reapply_tags.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_dg_reapply_tags.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf0620aba3f930e9c0cc95e1f2e8bab87f8a68502d5e9e836171eaa7d33f6b96
description: After updating or removing tags at the DMO level, reapply tags to synchronize a data graph with the latest tag configuration from its source DMOs. When you reapply tags, all existing tags on the data graph are removed and replaced with the current tags from source DMOs and fields.
products:
  - Data 360
release: "264"
---
# Reapply Tags for a Data Graph

After updating or removing tags at the DMO level, reapply tags to synchronize a data graph with the latest tag configuration from its source DMOs. When you reapply tags, all existing tags on the data graph are removed and replaced with the current tags from source DMOs and fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d195102e69">User Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d195102e69 ">To reapply tags for a data graph:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d195102e69 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Data 360 recalculates access to objects and fields, and subsequent queries return data based on the updated access rules. This action replaces the entire tag configuration.

1. In Data Graph, locate the data graph that you want to update.
2. In the confirmation dialog, click **Reapply**.