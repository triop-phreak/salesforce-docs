---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13e5ec7983d03c17be00db0aea996d98413a3b9f869afa4f5d8b45f1458815be
title: Create an Einstein Marketing Insight Bot
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_anlyz_emi_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_anlyz_emi_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f7c1867ef45e1ed15f1b6032ab0575ff4f79abd76d7c7c19b53c99ecac236e1e
description: To analyze your datasets and uncover aspects that affect performance in a positive or negative way, use an Einstein Marketing Insights bot.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create an Einstein Marketing Insight Bot

To analyze your datasets and uncover aspects that affect performance in a positive or negative way, use an Einstein Marketing Insights bot.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d59164e38">REQUIRED USER ROLE</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED USER ROLE" class="slds-cell-wrap" style="vertical-align:top;" headers="d59164e38 ">To create Insights bots</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59164e38 ">Admin or Power User</td>

          </tr>
        </tbody>
      </table>

1. On the **Analyze & Act** tab left navigation panel, click **Einstein Marketing Insights**.
2. Click the plus icon.
3. Select the KPI that you want to optimize such as Visitor Bounce or Click Through Rate. Not all measurements are available as KPIs. A measurement is eligible to be used as a KPI in an Insights Bot if it’s in the form of A/B, such as CPM, CPC, CTR, and other calculated metrics whose formulas are aligned with this format (A divided by B).
4. To add a filter, click **Add Filter**. Use a filter to narrow your bot results. For example, you can filter by data stream, creative, or conversion tag.
5. To optimize your KPI by increasing the value, click **Increase**. To optimize your KPI by decreasing the value, click **Decrease**.
6. To run your bot with default settings, click **Save & Run**.
7. To further customize your bot, in the left navigation window, click **Analysis Settings**.
    
    ![analysis settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/analyze/emi_create_settings.png)
8. From scheduling, set the frequency: how often you want the bot to run.
9. Select the time period: the date range when you want the bot to run (2).
10. Select the dimensions that the bot examines (3).
11. To further customize your bot, click **Advanced** in the left sidebar (4). To better reflect the commercial logic behind the selected measurements, change **volume measurement**. To send emails when new insights are available, set **email notifications**.
12. Click **Save and Run**.