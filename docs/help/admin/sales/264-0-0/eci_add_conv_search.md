---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 977b7d16bf5d2404cd9dfdb31826e2f870a55f025e942c022af3d9271976c38f
title: Turn On Conversation Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/eci_add_conv_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.eci_add_conv_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18c81f3abb76b6f974ecd61999c1dba2edf262d14d8e5e583ba10bebb10c607a
description: Enable Sales Signals from the Einstein for Sales page in Setup.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Turn On Conversation Search

Enable Sales Signals from the Einstein for Sales page in Setup.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Conversation Search is not available for testing in sandbox orgs because the Data 360 connectors for Einstein Conversation Insights features are not currently supported in sandbox environments.

Prior to enabling Sales Signals, the following features must be enabled:

- Einstein Conversation Insights: This can be enabled in Setup, from the General Settings page under Einstein Conversation Insights.
- Data 360: This can be enabled in Data Cloud Setup.

| Available in: Lightning Experience |
| --- |
| Available in **Starter**, **Pro**, **Enterprise**, **Performance**, **Unlimited**, and **Agentforce 1 Sales** Editions with the Einstein for Sales add-on and Einstein Conversation Insights. |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95168e107">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95168e107 ">To enable Einstein Conversation Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95168e107 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Navigate to the **General Settings** page under Einstein Conversation Insights in Setup.
2. Turn on Conversation Search.
    
    Turning on Conversation Search starts a search index creation and Data 360 sync process which takes some time to complete.
3. Grant access to Data 360 objects.
4. For remote orgs and non-default data spaces, make sure to [associate a permission set with your data space](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces_associate_perm_sets.htm&language=en_US) in order to use Conversation Search and other Data 360 features.

Conversation Search Considerations

- Conversation Search is only officially supported in English.
- Enabling Conversation Search consumes Data 360 credits from creating a search index, additional indexing for new transcripts, and search operations.
- All available transcripts are searched, but users see only the calls they have access to. Select a timestamp to jump to the related section of the call transcript and access other call details.