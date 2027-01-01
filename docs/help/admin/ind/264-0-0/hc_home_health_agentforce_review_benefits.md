---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f35d84c330a0d2f17b408b0cc534b0251f7bc1d3154cdae04c9eccef5a548c0
title: Review and Save AI-Generated Home Visit Benefits and Quotes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_agentforce_review_benefits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_agentforce_review_benefits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3bb17633ddbce90da39e78af4408ad9afd52c1903456bac18900f91865c3fd3
description: Deliver timely and optimal care to your patients by using Agentforce to analyze patient voice call transcripts, extract home healthcare requirements, and generate patient coverage benefits and quotes. As a care coordinator, review the generated benefits and quotes, add additional items, and save the final set of benefits and quotes. Agentforce automates the creation of coverage benefit and quote records for the patient, saving time and reducing manual effort.
products:
  - Health
release: "264"
---
# Review and Save AI-Generated Home Visit Benefits and Quotes

Deliver timely and optimal care to your patients by using Agentforce to analyze patient voice call transcripts, extract home healthcare requirements, and generate patient coverage benefits and quotes. As a care coordinator, review the generated benefits and quotes, add additional items, and save the final set of benefits and quotes. Agentforce automates the creation of coverage benefit and quote records for the patient, saving time and reducing manual effort.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Home Health, Salesforce Voice, and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28539e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28539e66 ">To review AI generated benefits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28539e66 ">
              <p>Context Service Runtime </p>
              <p>AND</p>
              <p>Data Cloud
                User</p>
              <p>AND</p>
              <p>Health Cloud Foundation</p>
              <p>AND</p>
              <p>Home Health Assistive
                Agent</p>
              <p>AND</p>
              <p>Home Health Quote</p>
              <p>AND</p>
              <p>Prompt Template
                User</p>
              <p>AND</p>
              <p>Service Cloud User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Salesforce Voice</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note The user interface of this product is available in English only and may not be fully supported in other languages.

1. Do one of the following.
    - From the App Launcher, find and select **Home Health**. On the Accounts tab, open the patient’s record page.
    - From the App Launcher, find and select **Voice Calls**, and select the voice call of the patient.
2. Open the Agentforce panel and select the agent for Home Health if it isn't selected by default.
3. Click **Get Patient Quote and Benefit Requirements**.
    
    - If you're on the patient account record page, Agentforce shows a list of ongoing and completed voice calls for the patient. Select a voice call to extract the requirements and click **Submit**.
    - If you're on the voice call record page, the agent might ask you to provide the patient account name as an additional input.
    
    Agentforce extracts the quote and benefit requirements from the voice call and lists the requirement details, such as count and services.
4. Click **Review Benefits and Quotes**.
    
    The Review Patient Home Healthcare Benefits and Quotes window appears and the details of the extracted benefits and quotes are auto-populated.
5. Review each extracted benefit and fill in any missing information.
6. Click **Verify** for each benefit.
7. Select a member plan for the patient. If a member plan isn't available for the patient, enter the name of the member plan you want to create.
8. To update a verified benefit, select the benefit, click **Unverify**, and then make the changes.
9. To remove a benefit, select the benefit, click **Unverify**, and then click **Remove**.
10. To add a custom benefit, click **Add Benefit**.
11. After verifying all the benefits, click **Next**.
12. Review each extracted quote and fill in any missing information.
    
    If you specify the visit type as Recurring, the recurrence details you specify when creating the quote are automatically populated when you schedule a home visit. You can edit the prepopulated details as needed.
13. Click **Verify** for each quote.
14. To update a verified quote, select the quote, click **Unverify**, and then make the changes.
15. To remove a quote, select the quote, click **Unverify**, and then click **Remove**.
16. To add a custom quote, click **Add Quote**.
17. After verifying all the quotes, click **Next**.
    
    Agentforce validates the benefits and quotes information.
18. In the Verified and Saved Benefits and Verified and Saved Quotes sections, review the list and click **Finish**.
    
    Agentforce creates coverage benefit, coverage benefit line item, coverage benefit limit, quote, and quote line item records for the patient. Agentforce also creates a member plan record if a member plan isn't available for the patient and then associates the coverage benefit with the member plan.