---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d49cada9cf3d104f0315edc1f3be55657b2f502161629442bb7574af031504ee
title: Evaluate Named Fetch Trees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_task_evaluate_nft.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_task_evaluate_nft.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 799ec6b8876e1c0d240d474dee0acb8aa12a7a03f3b5c44e45b9562fe85a154e
description: Evaluate named fetch trees (NFTs) to view query summaries, results, and errors for users and parent or child NFTs.
products:
  - Consumer Goods
release: "264"
---
# Evaluate Named Fetch Trees

Evaluate named fetch trees (NFTs) to view query summaries, results, and errors for users and parent or child NFTs.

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

1. In the Named Fetch Trees page, click ![Evaluate NFT icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_sync_mgmt-264-0-0-production-enus/dad5ce71-da84-4729-a755-bf10a3807f79/consumer_goods_retail_sync_mgmt/images/cg_evaluate_nft.png) for an NFT.
2. Select **Client App Id**.
3. Enter the root IDs that you need data for.
    
    Root ID is a unique 15-digit identifier that defines the Root Object ID field of an object. To enable the field, define the root IDs in the root IDs field. You can enter multiple root IDs separated by commas. If the field is empty, the query is executed without additional filters on root IDs. Only the user data specified in the Execute as User field is shown.
4. Select a user.
5. To run the query, click **Execute**.
    
    The query results appear as a table. The table has these columns: Tree Name, SOQL Statement, Tree Level, Result Set Length, and Exception.
6. To view the results for a tree in a separate table, click a tree name.
    
    By default, the query results show a list of 10 records. To view a list of 25 records, select **25** in the Query Limit field.