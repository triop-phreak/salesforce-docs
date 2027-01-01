---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc9c99b2771a7d29d7508b41f4242e8300467c7a115321f8d2703f18478c50f5
title: Review Pre-Visit Home Healthcare Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_agentforce_previsit_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_agentforce_previsit_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f903767c6f60965804c3f26f12d22bc6835ff49b5be2e5566e845cbf815e8ee
description: As a care resource, you can access a comprehensive pre-visit summary to efficiently review essential patient context directly from a scheduled visit's Overview section in the Field Service mobile app. You can expand the text to examine the complete clinical history and care plan, or initiate an audio readout to safely absorb this information hands-free during transit. This streamlined delivery of critical insights maximizes your operational productivity and on-the-road safety, equipping you to provide highly informed, personalized care immediately upon arrival.
products:
  - Health
release: "264"
---
# Review Pre-Visit Home Healthcare Summary

As a care resource, you can access a comprehensive pre-visit summary to efficiently review essential patient context directly from a scheduled visit's Overview section in the Field Service mobile app. You can expand the text to examine the complete clinical history and care plan, or initiate an audio readout to safely absorb this information hands-free during transit. This streamlined delivery of critical insights maximizes your operational productivity and on-the-road safety, equipping you to provide highly informed, personalized care immediately upon arrival.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Home Health, and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d158521e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158521e66 ">To review pre-visit summary:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d158521e66 ">
              <p>Context Service Runtime </p>
              <p>AND</p>
              <p>Data Cloud User</p>
              <p>AND</p>
              <p>Health Cloud Foundation</p>
              <p>AND</p>
              <p>Home Health Assistive Agent</p>
              <p>AND</p>
              <p>Prompt Template User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Einstein Field Service User </p>
            </td>

          </tr>
        </tbody>
      </table>

The pre-visit home healthcare summary covers details from the upcoming work order, patient information, patient's medical history (demographics, conditions, medications, allergies, observations, immunizations, and care plans), care resource preferences (skills, language, or gender), the parent maintenance plan, previously generated visits in that plan, any worksteps already completed for the work order, and planned work steps.

You must have the Field Service mobile app installed on your device.

1. Open the Field Service mobile app.
2. Go to the Schedule tab.
3. Select an upcoming home healthcare visit.
    
    The pre-visit summary appears in the Overview section.
4. To view the complete summary, select **Show More**.
5. To listen to the summary, click ![Speaker icon to play the summary](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/homehealthspeaker.png).