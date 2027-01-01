---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59a32ba1431b0d85c9fac84f35f9c24aabc425b361d90d0f096efd5b692e1dc1
title: Components of the Sync Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_concept_sync_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_concept_sync_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd40c9a5c72ed15f4fa0637d058243cd11bbfba317bfa66a3f7eeb6ed016b8fd
description: Configure the sync process using the Sync Management app.
products:
  - Consumer Goods
release: "264"
---
# Components of the Sync Process

Configure the sync process using the Sync Management app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
              <strong>Unlimited</strong> editions with Consumer Goods
              Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
              licenses.
            </p>
          </td>

        </tr>
      </tbody>
    </table>

The components of a sync process are:

- Client: Refers to the JavaScript part of the mobile framework.
- Server: Refers to APEX, Standard REST APIs, and custom APEX REST APIs.

Data sync depends on Standard Salesforce REST APIs and Custom APEX REST APIs.

Use tracked objects and named fetched trees to ensure that mobile devices receive only the data that is required to support your business. You can choose to sync data multiple times a day. But maintain a balance between supporting your business and syncing frequency because each sync uses API calls and network bandwidth.