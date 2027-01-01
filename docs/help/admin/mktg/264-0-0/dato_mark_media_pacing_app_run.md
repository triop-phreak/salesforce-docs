---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b858ba1760f284881fa224f19267c11bf710b351d183c78f8c13fe5f450757e
title: Run the Media Pacing App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_mark_media_pacing_app_run.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_mark_media_pacing_app_run.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9831e92626d18659d2d25cabdd0443aff0053bce74cf9dcbc43777c9f86c6214
description: After you install the Media Pacing app you can start visualizing your IO data. This allows you to easily and efficiently identify under and over pacing campaigns.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Run the Media Pacing App

After you install the Media Pacing app you can start visualizing your IO data. This allows you to easily and efficiently identify under and over pacing campaigns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65847e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65847e38 ">To view installed Marketplace apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65847e38 ">Admin, Power User, and Viewer</td>

          </tr>
        </tbody>
      </table>

The IOs are presented using color coding, allowing you to immediately identify how well each IO is pacing. The color coding is based on a calculation of the Actual Spend to date, as a percentage of the Expected Spend to date, and is governed by the following key:

< 70% = ‘Under pacing’, color: Red

\> 70% and < 90% = ‘Pacing Risk’, color: Orange

\> 90% and < 110% = ’Pacing On Track’, color: Green

\>110% = ‘Over pacing’, color: Purple

1. To open the app, go to your Workspace Apps and double-click. Notice in this example that the overall actual spend to date isn’t in line with the originally planned spend, resulting in under pacing.
    
    ![media\_pacing\_total](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_media_pacing_total.png)
2. To view only **Under Pacing** and **Over Pacing IOs**, change the filters under the overall score.
3. Change the date range at the top-right corner of the page if necessary. A few notes about the date range:
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note
    
    - Out of all the IOs that were active within the selected range, the earliest IO **Start Date**, and the latest **IO End Date** serve as the two extremities for the IO visualization.
    - All IOs that had any activity within the date range are visualized on the timeline view, each with its own **Start** and **End Date**.
    - There’s an option **Show Only Live IOs**. An IO is considered to be Live only if it’s active on the Current Date on which you’ve accessed the app. If the current date resides between an IO’s start and end dates, it’s visualized. Each IO is visualized with its own Start and End dates. This option allows you to instantly focus your view on IOs that are currently active and therefore require your attention more urgently than others.
4. In the **Timeline** view, focus on the IOs that require further monitoring to see what’s causing misalignment between the actual and planned data. Here you can see information about the IO, including IO Name, Capped Cost (budget), and IO Cost Type by default.
5. To change the columns, click the cogwheel and select the names you require. You can display up to three columns.
    
    ![media\_pacing\_column](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_media_pacing_column.png)
6. By default, the timeline display is at a **Monthly** breakdown, but you can change it to **Weekly** or **Daily** breakdowns.
7. In **IOs Remaining Days**, filter by remaining days, for example, view IOs that have less than 3 days left.
    
    ![remaining\_days](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_media_pacing_days.png)
8. To drill down, click a specific IO.
    
    ![drill down io](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_media_pacing_drill.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)
    
    Note
    
    - There are two important filter options here, which dynamically change the view and the title of the graph (3). (1) Spend/Units and (2) Daily/Total.
    - The app considers this IO to be over pacing because the actual cost is higher than the expected cost. After analyzing the Total aggregation mode, switch to Daily view and see on which actual days the spend exceeded what was planned, in order to try and understand what caused the over pacing.
    - To see the absolute values of each of the measurements and the difference between them, hover over a specific day.
9. Click the stacked view and view the actual media buys that generated activity on each day. They appear stacked on the bars of the graph.
10. Hover over an IO and view the media buy name. When media buy stacking is on, you can also see the top 5 media buys that generated the most spend or have delivered the most units (depending on your current focus). Spot the days on which a certain media buy was active and the activity that it generated.
11. Investigate an under pacing IO. Notice there’s an IO with no media buy associated with it, therefore it’s underpaying.
    
    ![media pacing under](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_media_pacing_under.png)
    
    Ask your Marketing Cloud Intelligence admin to look into it and make the required association in the MTC implementation within the workspace.
12. The Media Pacing app also provides an option so you can view out of the box EMI (Einstein Marketing Insights) that are pre-configured for your IOs. This is located below the date picker and shows all insights that were found. You can click an insight, which directs you to the EMI page so you can view more information about a specific insight.