---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33c8660c858930282597ae6c2508efc90d417760b1b8ce50bacfad4729c1ee54
title: Configure Named Queries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_task_create_named_query.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_task_create_named_query.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e557cdf5188ae65b18f8866f8b65b76fb273a48e93718691b2bc3ad8d7fdbc7
description: You can limit the data that is sent to a mobile device by configuring named queries.
products:
  - Consumer Goods
release: "264"
---
# Configure Named Queries

You can limit the data that is sent to a mobile device by configuring named queries.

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
3. Click **Named Queries**.
    
    The bindable names are sorted alphanumerically in ascending order by default. To sort the list in descending order, click **Bindable Name**
4. Add or update a Distribution or Limited Distribution type named query.
    
    The Limited Distribution named query returns only one record. This named query doesn’t support other named queries in the WHERE condition of a tracked object.
5. Perform an action:
    
    - To edit a query, click **Edit** for the query.
    - To create a query, click **New**.
    
    The respective named query page appears. The Bindable Name and SOQL Statement fields are blank if you’re creating a query.
6. If the query is new, perform an action:
    1. Enter a bindable name.
    2. Enter a bindable name.
    3. Enter a SOQL statement.
        
        In Limited Distribution, a sample SOQL statement could be `Select ID from User`.
7. To get the complete data for a user, search and select the user.
    
    You can view the total distributed data for a user and evaluate the result of queries in the context of the user. You can get the quantitative and qualitative information of the data synced to a mobile device by a user. By default, the currently logged-in user is shown.
8. To view the SOQL query for the current user and the result of the named query, click **Execute**.
9. Save your changes.