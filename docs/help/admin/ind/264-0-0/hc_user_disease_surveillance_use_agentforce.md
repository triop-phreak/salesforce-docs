---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef474fd266210cd2d704c2a5dc809e95af93fb37f5c6f7979e09d3324d1bc9ab
title: Classify Public Health Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_user_disease_surveillance_use_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_user_disease_surveillance_use_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c791443b362afa15353008847aa3835a04d9ff9813fe6b0fd85ad917a07ebcd
description: Utilize Agentforce to classify public health cases associated with infectious diseases. Leverage the agent's capability to analyze patient health data and categorize cases as Confirmed, Suspected, or Probable. Boost productivity and reduce manual work through automated classification. Support early outbreak detection and rapid response times with timely and accurate assessments. Use confidence scores and attribution insights to make informed decisions.
products:
  - Health
release: "264"
---
# Classify Public Health Cases

Utilize Agentforce to classify public health cases associated with infectious diseases. Leverage the agent's capability to analyze patient health data and categorize cases as Confirmed, Suspected, or Probable. Boost productivity and reduce manual work through automated classification. Support early outbreak detection and rapid response times with timely and accurate assessments. Use confidence scores and attribution insights to make informed decisions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Agentforce for Health Cloud, Universal Credit Metering, and Agentforce Employee Agent add-on licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102905e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102905e68 ">To classify public health cases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102905e68 ">
              <p>Disease Surveillance</p>
              <p>AND</p>
              <p>Access Case Classification Assistive Agent
              </p>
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

1. From the App Launcher, find and select **Disease Surveillance**. On the Case tab, select the case record you want to classify.
2. Open the Agentforce panel and select the agent for Public Health if it isn't selected by default.
3. Click **Classify Public Health Case**. If you're not on the case record page, the agent might ask you to provide the case number or case id.
    
    Agentforce analyzes patient health data associated with the case ID and classifies the case. You receive the case classification with a confidence score and the top predictors supporting the output, which helps you make informed decisions.
4. Review the Agent's suggestion and click **Update Status** to update the case classification status.
    
    Agentforce updates the health condition record for the patient associated with the case.