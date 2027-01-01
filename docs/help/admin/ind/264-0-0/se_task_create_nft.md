---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1a0bc1e26b76c1e55e3e56f7862df0ad10c0885b41cd9f76b2c4e61baa7c42a
title: Configure Named Fetch Trees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_task_create_nft.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_task_create_nft.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 777aab00376e16576324d5a72b858026b17f4dfe39983040f817d4c14961d4f8
description: Configure named fetch trees (NFTs) to define the objects, join fields, and filters that the offline mobile app downloads during sync.
products:
  - Consumer Goods
release: "264"
---
# Configure Named Fetch Trees

Configure named fetch trees (NFTs) to define the objects, join fields, and filters that the offline mobile app downloads during sync.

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

1. From the App Launcher, find and select **Sync Management**.
2. Click the **Sync Configuration** tab.
3. Click **Named Fetched Trees**.
    
    NFTs are shown in a tree structure.
4. Click **New**.
5. Enter a name for the NFT.
    
    You can name only parent nodes. Child nodes inherit the parent node’s name.
6. Select the object API name that you want to retrieve data for.
7. To join the object with the parent node or to filter the root node records based on their IDs, select a join field.
8. If necessary, to define the child node field that you want to compare with the parent node, select a parent join node.
9. To filter the data based on predefined conditions, enter a Where clause.
10. To download data for tracked object using the standard Salesforce REST API, select **SF Rest Enabled**.
11. Save your changes.