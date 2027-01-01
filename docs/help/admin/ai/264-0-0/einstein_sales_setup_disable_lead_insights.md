---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b998cd3d4bb850c004ea5f2dbe2d793a88d4d6b915c35d136c095bdb113aec9c
title: Disable Einstein Lead Scoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/einstein_sales_setup_disable_lead_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.einstein_sales_setup_disable_lead_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df395b70574165014d4a61bc6be6a2e5cd36899ef56277a071fc6ab9c8f13257
description: If your company decides to turn off Einstein Lead Scoring, take steps to avoid errors with CRM Analytics Data Sync.
products:
  - Sales Cloud
  - Cross Cloud
release: "264"
---
# Disable Einstein Lead Scoring

If your company decides to turn off Einstein Lead Scoring, take steps to avoid errors with CRM Analytics Data Sync.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud Einstein, which is available in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Enterprise</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5273e49">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5273e49 ">To disable Einstein Lead Scoring:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5273e49 ">Customize Application AND Modify All Data AND View All Profiles</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5273e49 ">To disable CRM Analytics dataflows:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5273e49 ">Edit Analytics Dataflows</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Einstein Lead Scoring, and then select **Einstein Lead Scoring** under **Einstein Sales**.
2. Disable Einstein Lead Scoring.
3. In Analytics Studio, click **Data Manager** and then click **Dataflows & Recipes**.
4. Find the Einstein Lead Scoring dataflow, open Options, and then select **Delete**.
5. Click **Connect**.
6. From the list of objects, click **Lead** and then click **Continue**.
7. Scroll to find the ScoreIntelligenceId column. To disable the field from the data sync, click **X** next to the column name.
8. **Save** your changes.
9. Click **Connect**.
10. Click **Lead** and then **Continue**.
11. To remove the ScoreIntelligence.Score >= 0 filter, click ![The Filter icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-einstein_sales-264-0-0-production-enus/77ae216b-f64d-4c22-924b-1527b3ed001f/resources-global/_corporate/images/icon_filterList.png), and then delete the filter text.
12. Click **Done**, and then save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-einstein_sales-264-0-0-production-enus/77ae216b-f64d-4c22-924b-1527b3ed001f/images/icon_note.png)

Note The system requires at least 24 hours to clear old data. If you re-enable Einstein Lead Scoring before data removal is complete, the older data appears on lead records.