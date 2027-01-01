---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0e7a30a837cf32b561fb5036848688cc00e8091d47d88e5364d0dd4a70d906b
title: Home Health Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_enhanced_analytics_home_health_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_enhanced_analytics_home_health_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8de29712135e0207a02861387208c2a0022ac42c1763c47b9caefe5fe5aade0
description: Use the Home Health Insights dashboard to gain insights into home healthcare resources' work hours, appointments, utilization rate, and overall service efficiency. See a comprehensive view of care resources' work schedules to optimize productivity and improve patient care.
products:
  - Health
release: "264"
---
# Home Health Insights

Use the Home Health Insights dashboard to gain insights into home healthcare resources' work hours, appointments, utilization rate, and overall service efficiency. See a comprehensive view of care resources' work schedules to optimize productivity and improve patient care.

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
                license</p>
            </td>

          </tr>
        </tbody>
      </table>

Filter the charts in the Home Health Insights dashboard based on the care resource service region, home visit type, duration, and home visit hours. The dashboard consists of Care Resource and Patients pages.

## Care Resource Page

See real-time data on key metrics, including patient count, care resource count, care resource-to-patient ratio, and care resources' work hours, including average travel and care time. Enhance resource planning and optimize care service efficiency by using these insights on scheduled home visit hours, actual working hours, and utilization rate.

![Home Health Insights Dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/health_analytics_home_care_resource.png)

The Care Resource page includes Utilization, Visits, and Appointments tabs.

- The Utilization page provides insights into care resource efficiency by analyzing utilization levels. View the total number of care resources and see their distribution across different utilization levels—Overutilized, Well-utilized, and Underutilized.
- The Visits page analyzes the allocation and distribution of care resources based on the types of home visits that the resources handle. See the visit distribution by time (monthly, weekly, or daily) or based on visit type and home visit hours. You can also see a comparative analysis between recurring care type and Start of Care (SoC) to distinguish new patients from ongoing or follow-up care.
- The Appointments page shows an overview of all appointments, including the total count, status distribution, and appointment details associated with each care resource. Use these insights to enhance resource scheduling and optimize care management strategies.

## Patients Page

Get a quick overview of patient-related data, including the total number of patients, patients under treatment (Recurring), patients who haven’t started treatment (Start of Care), available care resources, care resource-to-patient ratio, home visit type distribution, and authorization status for each care request.

![Home Health Insights Patients Page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/home_health_analytics_patients.png)

- Analyze patient distribution based on scheduled home visit types and differentiate patients by Start of Care and Recurring statuses (1). Use these insights to assess care service demand, measure patient turnover, and gauge future care demands.
- Monitor the number of care requests based on authorization status for a quick view of the pending authorizations and to prevent potential delays or disruptions in patient care due to authorization issues (2).
- Click **View Details** to access the Care Service Visit Plans page and get more information on each care request (3).