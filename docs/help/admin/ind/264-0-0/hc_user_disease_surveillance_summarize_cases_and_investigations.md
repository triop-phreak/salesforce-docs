---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9280a93fe40da1067fcadcc2b3cf0bb14bf9c258099aef66d8dac642bf23dbc1
title: Summarize Disease Surveillance Cases and Investigations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_user_disease_surveillance_summarize_cases_and_investigations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_user_disease_surveillance_summarize_cases_and_investigations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e64834c1fc7223bfb0387a4c0fec777e06c054bea5bdbc0f510909eb57e5d91
description: Leverage Agentforce to get clear, structured summaries taken from assessments, investigations, and outbreak data without switching between multiple screens. Improve reporting, decision making, and response times with focused, ready to use overviews. Agentforce analyzes complex case data into disease investigation summaries with patient details, symptoms, exposure sources, inspection findings, and public health case summaries combining investigations, lab results, hospitalization records, and interventions into one comprehensive case view.
products:
  - Health
release: "264"
---
# Summarize Disease Surveillance Cases and Investigations

Leverage Agentforce to get clear, structured summaries taken from assessments, investigations, and outbreak data without switching between multiple screens. Improve reporting, decision making, and response times with focused, ready to use overviews. Agentforce analyzes complex case data into disease investigation summaries with patient details, symptoms, exposure sources, inspection findings, and public health case summaries combining investigations, lab results, hospitalization records, and interventions into one comprehensive case view.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Agentforce for Health Cloud, Universal Credit Metering, and Agentforce Employee Agent add-on licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52530e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52530e68 ">To classify public health cases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52530e68 ">
              <p>Disease Surveillance</p>
              <p>AND</p>
              <p>Use Disease Surveillance AI Assistive Agent </p>
              <p>AND</p>
              <p>Data Cloud User</p>
              <p>AND</p>
              <p>Health Cloud
                Foundation</p>
              <p>AND</p>
              <p>Prompt Template User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Context Service
                Runtime</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note The user interface of this product is available in English only and may not be fully supported in other languages.

1. From the App Launcher, find and select **Disease Surveillance**. On the Case tab, select the case record you want a summary for.
2. Open the Agentforce panel and select the agent for Public Health if it isn't selected by default.
3. Click **Summarize Public Health Case**. If you're not on the case record page, the agent might ask you to provide the case number or case id.
    
    Agentforce analyzes the case information and creates a summary. You see the case overview including investigations, lab results, risk assessments, symptom onset, hospitalization status, and any interventions.
4. To get an investigation summary, select the Disease Investigation tab, and then select the investigation id.
5. From the Agentforce panel, click **Summarize Disease Investigation** . If you're not on the investigation record page, the agent might ask you to provide the investigation name or id.
    
    Agentforce analyzes the investigation data and creates a summary. The investigation summary includes reported symptoms and onset date, possible exposure sources such as travel history and recent contacts, and relevant inspection findings and other investigative details.