---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b14922868efe9abbaeca96189b61c46038e123b8bd45f80053347bd44a80f059
title: Create a Vector Search Index
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_payment_reconciliation_setup_vector_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_payment_reconciliation_setup_vector_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ba0935beae42239676b1a2e9eadac38cba2f330c572eb79ff9e74b05fc03233
description: Enhance the searchability of your data by creating a vector search index on the Account object.
products:
  - Revenue Cloud
release: "264"
---
# Create a Vector Search Index

Enhance the searchability of your data by creating a vector search index on the Account object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65825e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65825e73 ">To create a vector search index:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65825e73 ">
              <p style="margin-bottom:0;">Data Cloud Architect permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

For any data and query requirements, [create a vector search index](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_create_vector_index_config.htm&type=5&language=en_US) to enhance the searchability of your data.

1. Select **Account** as the source object.
2. On the chunking page, click **Manage Fields** and add **Account Name**.
    
    The chunking strategy is autopopulated as Passage Extraction.
3. Click **Next** twice.
4. Review the configuration and target data model objects, and then save the search index.
5. Track the status of the search index and make sure it’s in Ready state.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Though the creation of a vector search index is a one-time task, make sure that you rebuild the vector search index when new accounts are added to the data streams.