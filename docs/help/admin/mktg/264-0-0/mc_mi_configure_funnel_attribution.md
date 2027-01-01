---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 53c8a267ca55e9f5c9c64bb57a0c4c83a3436fa5f64693fbb4aa0304eeb277b0
title: Configure a Funnel-Based Attribution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_configure_funnel_attribution.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_configure_funnel_attribution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 416accf8d6a7f0eb3eb4eff8b46ca120940cd46085d57b0057fc68bcc147f6d0
description: Configure funnel-based attribution to distribute conversion credit across funnel stage transitions and track how prospects progress through the buyer journey.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Configure a Funnel-Based Attribution

Configure funnel-based attribution to distribute conversion credit across funnel stage transitions and track how prospects progress through the buyer journey.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited,</strong> and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13016e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13016e66 ">To configure funnel-based attribution</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13016e66 ">Marketing Intelligence Admin </td>

          </tr>
        </tbody>
      </table>

1. In Marketing Intelligence, from the Data Management tab, click **Funnel-Based Attribution**.
2. Click **New Attribution**.
3. Select the data space, name your attribution, add a description, and then click **Next**.
4. Set the lookback window.
    
    The lookback window defines how far back to consider stage transitions before a conversion.
5. Set the Identity Resolution Rule.
    
    The identity resolution rule defines how customer interactions across devices or channels are linked to a single identity.
6. Select the attribution models.
    
    Select one or more models, such as First Touch or Last Touch. Each model distributes credit differently. For more information, see [Attribution in Marketing Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_attribution_overview.htm&release=264.0.0&type=5 "Attribution in Marketing Intelligence is the practice of identifying which marketing activities, channels, and touchpoints contribute to a desired business outcome—such as a lead conversion, pipeline creation, or closed deal. By understanding attribution, marketing teams can make smarter investment decisions, optimize campaign performance, and demonstrate the business impact of their work.").
7. Click **Save**.
8. Add funnel stages.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mi-264-0-0-production-enus/28f3fece-62bc-417f-baf3-c55ed380fd5c/images/icon_note.png)
    
    Note You can edit or add stages at any time while the attribution is in draft status. After you click Deploy, you can no longer edit or add.
    
    1. Click **Add Stage** and define up to 4 stages.
        
        For example, Email Send → Click → Add to Cart → Order Placed.
    2. Drag stages to reorder as needed.
9. Add a signal to each stage. Each signal must contain only these fields.
    
    - CampaignName
    - Channel
    - Count—A metric field that quantifies the engagement signal. Select a unique count field for each stage.
    
    1. In a stage, search and select the signal you want to add.
    2. Repeat this step for each funnel stage.
10. Add the conversion metric. Select only one metric. If you don’t select a metric, the stage uses a count-based metric by default.
    1. Click **\+ Change Metric**.
    2. Search and select the metric.
    3. Click **Save**.
11. Review the configuration. Confirm that each signal meets the field requirements and uses a unique stage metric.
12. Click **Deploy**.
    
    When deployment is complete, go to the Marketing Analytics tab to view attribution insights and analyze funnel performance.