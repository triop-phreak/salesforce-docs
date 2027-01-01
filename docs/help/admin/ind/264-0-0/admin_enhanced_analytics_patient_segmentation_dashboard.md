---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21ea2ae07e330cb0dacfb1cf871a44dabfc301dd0c363814eadf2c3666b252a7
title: Patient Segmentation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_enhanced_analytics_patient_segmentation_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_enhanced_analytics_patient_segmentation_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49e81e45ec9bf7c01c4b57951a1b660cadc4f7f4a7b955b35689d016cb718f83
description: Use the Patient Segmentation dashboard in the Enhanced Analytics for Healthcare app to gain insights into patients’ demographics, risk scores, and health conditions. Identify high-risk patients and assess their priorities to strategically allocate resources to improve patient care and optimize resource utilization.
products:
  - Health
release: "264"
---
# Patient Segmentation

Use the Patient Segmentation dashboard in the Enhanced Analytics for Healthcare app to gain insights into patients’ demographics, risk scores, and health conditions. Identify high-risk patients and assess their priorities to strategically allocate resources to improve patient care and optimize resource utilization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud
                with the Revenue Intelligence for Health or CRM Analytics for Health Cloud add-on
                license.</p>
            </td>

          </tr>
        </tbody>
      </table>

Care managers can effectively analyze patient data by filtering the charts based on specific criteria such as year, patient enrollment type, health conditions, gender, age, and risk band. The dashboard consists of the Patient Outreach page and the Overview page.

- On the Patient Outreach page, care managers can easily access the total number of patients, view the distribution of patients across different risk bands, and analyze patient demographics based on location. They can also examine the details of individual patients to better understand their specific needs and requirements. ![Patients Outreach Page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/patients_outreach_segmentation_dashboard.png)
- The Overview page provides a quick summary of patient-related data, including the distribution of patients across different locations and the distribution of patients across various age groups. Use the insights to quickly analyze the patients based on location and health conditions for better decision-making and resource planning. ![Overview Page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/overview_patient_segmentation_dashboard.png)

Patient Segmentation KPIs  
| Patient Segmentation KPI | Description |
| --- | --- |
| Total Patients | The total count of active account IDs. |
| Risk Score | The sum of HCC RiskScores, Disease Interaction RiskScores, Disabled InteractionRiskScores, AgeBandRiskScores, ORECRiskScores, and MedicaidRiskScores. |
| No of Conditions | The count of health conditions for a patient for the selected year. |
| Tasks Overdue | The number of open tasks with activity dates before the current date. |
| Social Determinants | The number of care determinants identified for each patient. This KPI provides insights into the broader context of patients' lives so healthcare providers can make more informed decisions about their care plans. |