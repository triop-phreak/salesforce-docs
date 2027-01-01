---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9aab336575d706b7f091c1fe49140a842c9f7f0d013734933ce9db20eb8af082
title: Set Up Remote Monitoring in Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_remote_monitoring_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_remote_monitoring_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: feb24ae464d499ef8144934349d6d46f052483b478749dffd46cd9bbd183f339
description: Create code sets, units of measure, and care metric targets to set up remote monitoring. Enable care coordinators to remotely monitor health metrics by displaying care observations and remote monitoring charts on the patient’s account page.
products:
  - Health
release: "264"
---
# Set Up Remote Monitoring in Health Cloud

Create code sets, units of measure, and care metric targets to set up remote monitoring. Enable care coordinators to remotely monitor health metrics by displaying care observations and remote monitoring charts on the patient’s account page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Create Code Sets for Health Care Metrics](https://help.salesforce.com/s/articleView?id=ind.hc_create_code_sets_for_healthcare_metrics.htm&release=264.0.0&type=5)**  
    Code sets define the metrics that providers monitor in patients, for example, blood sugar, cholesterol level, and amount of exercise. Define the code sets your providers use with their patients.
- **[Create Units of Measure for Health Care Metrics](https://help.salesforce.com/s/articleView?id=ind.hc_create_units_of_measure.htm&release=264.0.0&type=5)**  
    Define units of measure to use with code sets for monitoring healthcare metrics. For example, to monitor a patient’s amount of exercise, create a unit of measure called Hours Per Week.
- **[Set Org-Level Care Metric Targets](https://help.salesforce.com/s/articleView?id=ind.hc_set_org_level_care_metric_target.htm&release=264.0.0&type=5)**  
    Care metric targets represent health care goals. As an admin, you can set org-level care metric targets that care coordinators can use as a starting point when creating targets for specific patients. Setting org-level care metric targets is optional.
- **[Add Care Observations to the Patient Account Page](https://help.salesforce.com/s/articleView?id=ind.hc_add_care_observations_to_the_patient_account_page.htm&release=264.0.0&type=5)**  
    Display care observations as a related list on the patient account page. Care observations help care coordinators track patients’ real-time biometric data.
- **[Display Remote Monitoring Charts on the Patient Account Page](https://help.salesforce.com/s/articleView?id=ind.hc_display_remote_monitoring_charts_on_the_patient_account_page.htm&release=264.0.0&type=5)**  
    Charts that show biometric data and health metrics such as heart rate, blood pressure, or blood glucose levels help care coordinators track patient health. Add the Remote Charting Component to the account page and verify field level security on health metric fields so care coordinators can see relevant patient data.