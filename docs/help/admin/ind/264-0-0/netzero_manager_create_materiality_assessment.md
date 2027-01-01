---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a05a0bbbdec925bb6bbd90ac0384d3486fe8be515e582f0fb01736286145f45d
title: Create a Materiality Assessment in Net Zero Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_materiality_assessment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_materiality_assessment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54ee98cc31c311a552b2f1b4fed9d679294ae896361434080d0a9dedb07b2098
description: Create a materiality assessment to conduct an assessment of material topics. Then, calculate impact scores for each topic, to compare the impact to the company and the impact to the environment and society across different topics.
products:
  - Net Zero
release: "264"
---
# Create a Materiality Assessment in Net Zero Cloud

Create a materiality assessment to conduct an assessment of material topics. Then, calculate impact scores for each topic, to compare the impact to the company and the impact to the environment and society across different topics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Net Zero Cloud Growth license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14096e78">Permission Set Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14096e78 ">To enter and modify data:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14096e78 ">
                <p>Net Zero Cloud Manager</p>
                <p> OR</p>
                <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
              </td>

            </tr>
          </tbody>
        </table>

## Create a Materiality Assessment

Create a materiality assessment to assess the importance of environmental, social, and governance (ESG) issues to stakeholders.

1. From the App Launcher, find and select **Materiality Assessment Hub**.
2. From the Materiality Assessment Hub menu, select **Materiality Assessments**.
3. Click **New**.
4. Enter the assessment name, status, description, and the disclosure reporting period.
5. Save your changes.

## Set Up Materiality Survey Questions

Select your materiality assessment survey questions and map them to your materiality assessment topics.

1. From the App Launcher, find and select **Materiality Assessment Hub**.
2. From the Materiality Assessment Hub menu, select **Materiality Assessments**.
3. In the Materiality Topics Questions section of the materiality assessment record, click **New**.
4. Select the impact type this question evaluates.
    - Inward: Reflects the impact that this topic can have on your business’ financial success.
    - Outward: Reflects the impact that your business can have on the society and the environment.
5. Select a survey question and a materiality topic.
    
    After you save your assessment questions, you can’t modify the survey. To edit the survey, delete the survey questions and then recreate the materiality topic questions.
6. Save your changes.

## Add Stakeholder Categories to a Materiality Assessment

You can organize materiality stakeholders into groups, such as employees, shareholders, suppliers, or customers.

1. From the App Launcher, find and select **Materiality Assessment Hub**.
2. From the Materiality Assessment Hub menu, select **Materiality Assessments**.
3. In the Stakeholder Categories section of the materiality assessment record, click **New**.
4. Select a category.
5. Enter a weighting percentage to apply to the responses when the materiality score is calculated.
    
    For example, you have Employees and Investors as stakeholder categories. You give a 60% weighting percentage to employees and 40% to investors to accentuate the impact of employee responses relative to investors.
6. Save your changes.

## Add Stakeholders to a Materiality Assessment

Add stakeholders who can be internal participants, such as leadership, or external participants, such as shareholders, suppliers, and customers. A stakeholder can either affect or be affected by the business.

1. From the App Launcher, find and select **Materiality Assessment Hub**.
2. From the Materiality Assessment Hub menu, select **Materiality Assessments**.
3. In the Stakeholders section of the materiality assessment record, click **New**.
4. Select the contact or user.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_user-264-0-0-production-enus/04b063b0-1cd5-4c6e-bb8b-aa01f864c4dc/images/icon_note.png)
    
    Note If you select a user, the stakeholder must authenticate in the org before filling out materiality assessment surveys.
5. If you want someone else to complete the assessment for the stakeholder, enter a proxy user.
    
    Ensure that the proxy user can log in to Salesforce to complete the assessment survey.
6. Enter a weighting percentage to apply to the responses when the materiality score is calculated.
7. Save your changes.