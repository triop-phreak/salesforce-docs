---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d6f2eecab3614305f6406eb38dd7c7a1f44f3db8ef5e9e484043ce2a54c1a77
title: Enrich Your Org with Calculated Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/enrich_your_org_with_calculated_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.enrich_your_org_with_calculated_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b51cf63cb3d756b052f0d62b3d3d4dd1b299338af8e9b3620beff97f9350dba
description: Create metrics like customer health scores or usage averages to find complex service needs. Send these values to Salesforce records so agents can see them in real time.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Enrich Your Org with Calculated Insights

Create metrics like customer health scores or usage averages to find complex service needs. Send these values to Salesforce records so agents can see them in real time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Available in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">additional add-on licenses</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">LWR</a> and <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;language=en_US&amp;type=5" target="_blank">Aura</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53616e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53616e79 ">To create calculated insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53616e79 ">Data 360 Architect</td>

          </tr>
        </tbody>
      </table>

Make sure that your data streams complete their initial ingestion. Confirm that you map the Data Model Objects. See [Calculated Insights.](https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights.htm&type=5&language=en_US)

Calculated insights aggregate raw data into high-level metrics. Synchronizing these metrics back to Service records makes sure that agents see the specific health scores or product signals that trigger proactive outreach campaigns.

1. From Data 360, go to the Calculated Insights tab and click **New**.
2. Select **Create from a Data Kit** and click **Next**.
3. Select the relevant service insights and click **Publish**.
4. From your personal settings, in the Quick Find box, enter Enrichment, and select **Copy Field**.
5. Click **New**, select ‌ **Calculated Insight**, and map it to a field on a Salesforce object.