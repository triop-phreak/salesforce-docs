---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bb73f20ff4895e71c9037bcc288fb27f8fa05abc8aac81df651fabe31893e6b
title: Turn On Sales Signals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/eci_add_signals.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.eci_add_signals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 575a06da9fa9c3365235c141a58e107b4f449741f457634d26ff72ed2adc6130
description: Enable Sales Signals from the Einstein for Sales page in Setup.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Turn On Sales Signals

Enable Sales Signals from the Einstein for Sales page in Setup.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Sales Signals is not available for testing in sandbox orgs because the Data 360 connectors for Einstein Conversation Insights features are not currently supported in sandbox environments.

Prior to enabling Sales Signals, the following features must be enabled:

- Einstein Conversation Insights (ECI): This can be enabled in Setup, from the General Settings page under Einstein Conversation Insights.
- Einstein Generative AI: This can be enabled in Setup, from the Einstein Generative AI Setup page.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_tip.png)

Tip Check out this feature in Salesforce Go! Find a guided setup experience, explore more content, discover related features, and monitor feature usage. See [Discover and Set Up Features With Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&type=5&language=en_US).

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d107762e106">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d107762e106 ">To enable Einstein Conversation Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107762e106 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Navigate to the **Einstein for Sales** page in Setup.
2. Make sure Data 360 is set up.
    
    Follow the steps in the wizard to enable Data 360.
3. Connect Sales Signals to Data 360.
    
    Connecting Sales Signals starts a Data 360 sync process of transcript and insight data from up to six months back, and ensures this data is captured moving forward.
4. Turn on Sales Signals.
5. Assign permission sets to users. To grant access to view and refresh Sales Signals, assign users the **Einstein Sales Signals** permission set.
6. Grant access to Data 360 objects.

There are a few requirements to see conversation data in Sales Signals:

- At least 100 instances of a specific keyword insight from calls made in the last 6 months are needed to begin using Sales Signals. This does not include automatic insights such as Longest Monologue or Question.
- Competitor and Product insights should be configured beforehand. You can configure keyword insights from the Call Insights page in Setup.
- Only keywords and transcripts in English are supported at this time.
- Calls must be at least two minutes long and include a transcript.
- 100 segments with a particular competitor or product are needed for a given insight to appear.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
    
    Note If you want to determine the number of insights in your org, you can use Query Editor in Data 360. In Data 360, go to the Query Editor tab and enter a query like the sample listed below.
    
    ```
    SELECT Subject__c, COUNT(*) FROM "ActivityInsightSubject_00DSG00000ORnRp_dll" GROUP BY Subject_c
    ```
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
    
    Note If your ECI data has been [migrated to the Salesforce Platform](https://help.salesforce.com/s/articleView?id=005317124&type=1&language=en_US), use a query like the sample listed below instead.
    
    ```
    SELECT InsightSubject__c, COUNT(*) FROM "VideoCallInsight_Home__dll" WHERE InsightModel__c = 'KEYWORD' GROUP BY InsightSubject__c ORDER BY COUNT(*) DESC
    ```

#### See Also

- [Sales Signals Powered by Einstein Generative AI](https://help.salesforce.com/s/articleView?id=sales.eci_conv_signals.htm&release=264.0.0&type=5 "Einstein Conversation Insights users can see the topics that matter most to customers. Users can filter topics by category and keyword to see a dashboard of relevant signals and conversations. These conversations are based on products or competitors you identified while setting up ECI. Drill into each topic for more details, so that you and your team can identify any obstacles or opportunities.")