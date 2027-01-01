---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 291d8053edbc493cc9bdafa3004a96910f10c21d3786c7a9e0e0c2c4a7761ada
title: "Analytics for Health Cloud: Risk Stratification (Managed Package Feature)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_wave_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_wave_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52ebe78c51c5ca2a0ac5ab844b98e2f8ec45baba77a3ff392590b9c4ad2e9673
description: "Analytics for Health Cloud: Risk Stratification helps your company identify high-risk patients. Use this information to proactively manage those patients and provide preventive care to reduce over-consumption of expensive healthcare resources."
products:
  - Health
release: "264"
---
# Analytics for Health Cloud: Risk Stratification (Managed Package Feature)

Analytics for Health Cloud: Risk Stratification helps your company identify high-risk patients. Use this information to proactively manage those patients and provide preventive care to reduce over-consumption of expensive healthcare resources.

The Analytics for Health Cloud: Risk Stratification app includes embedded dashboards that connect with the Health Cloud risk scoring tables. The dashboards display the calculated risk scores based on the CMS-Hierarchical Condition Category (HCC) risk adjustment model.

You can install the package that contains the app after you install and implement the core Health Cloud package. To use the Analytics for Health Cloud: Risk Stratification app, add the related tabs to the Health Cloud app. Make sure that each user profile can see the tabs by default.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Each Health Cloud org comes with five CRM Analytics app permission set licenses. Available in English only. Localization isn’t supported, so all users see the same date, time, and number formats, regardless of their own locale and language settings.

- **[Enable a Permission Set License for the Admin](https://help.salesforce.com/s/articleView?id=ind.admin_wave_perms.htm&release=264.0.0&type=5)**  
    Enable the CRM Analytics Plus permission set license to create a permission set for Health Cloud admins.
- **[Create a Permission Set for the Health Cloud CRM Analytics Admin](https://help.salesforce.com/s/articleView?id=ind.admin_wave_admin_permset.htm&release=264.0.0&type=5)**  
    After you enable the CRM Analytics Platform permission set license, create a permission set to assign to the Health Cloud CRM Analytics admin user. This permission set enables full access to manage Analytics for Health Cloud.
- **[Install the Einstein Analytics for Health Cloud: Risk Stratification Package](https://help.salesforce.com/s/articleView?id=ind.admin_unmanaged_package_wave.htm&release=264.0.0&type=5)**  
    The Einstein Analytics for Health Cloud: Risk Stratification package contains functionality for the CRM Analytics for Health Cloud: Risk Stratification dashboard.
- **[Assign Permission Sets for Analytics for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.admin_assign_wave_admin_perm_set.htm&release=264.0.0&type=5)**  
    Assign permission sets to give the right users access to Analytics for Health Cloud functionality.
- **[Add Remote Site Settings for Analytics Patient Lists](https://help.salesforce.com/s/articleView?id=ind.admin_remote_site_settings.htm&release=264.0.0&type=5)**  
    Enable remote site settings so that care coordinators can send patient lists from the Analytics for Health Cloud dashboard to the Health Cloud console.
- **[Give Your Users Access to CRM Analytics](https://help.salesforce.com/s/articleView?id=ind.hc_give_users_access_to_crm_analytics.htm&release=264.0.0&type=5)**  
    Assign the appropriate permissions so that users can view reports and dashboards in Analytics Studio, and view patient data.
- **[Set Up and Start Risk Scoring Dataflow](https://help.salesforce.com/s/articleView?id=ind.admin_setup_run_wave_dataflow_risk.htm&release=264.0.0&type=5)**  
    Set up row-level security to restrict access to records as needed. Schedule the app to refresh daily to ensure that it’s using up-to-date data.
- **[Set Up Dashboards](https://help.salesforce.com/s/articleView?id=ind.admin_setup_wave_dashboards.htm&release=264.0.0&type=5)**  
    Upload extended metadata (XMD) files to make sure that all custom colors, labels, and quick actions are available for dashboards in Analytics for Health Cloud. Extended metadata (XMD) enables you to customize the formatting of dataset fields and their values in CRM Analytics dashboards and lenses. If you modify the XMD for a dataset, every UI visualization that uses the dataset shows the modified format.
- **[Add Picklist Values and Page Layouts for CRM Analytics](https://help.salesforce.com/s/articleView?id=ind.admin_wave_upgrade_steps.htm&release=264.0.0&type=5)**  
    When you upgrade an existing Health Cloud org to use Analytics for Health Cloud: Risk Stratification, you must add extra picklist values to the Account record type. Also, make sure to add extra fields to the page layouts for objects that are used to calculate patient risk scores.
- **[Add Risk Scoring Record Types to the Admin Profile](https://help.salesforce.com/s/articleView?id=ind.admin_risk_CMS_record_types.htm&release=264.0.0&type=5)**  
    To expose CMS Risk Scoring data in a CRM Analytics dashboard, you must add the associated record types to the Health Cloud admin profile.
- **[Health Cloud Risk Scoring Data Tables](https://help.salesforce.com/s/articleView?id=ind.admin_wave_risk_scoring_tables.htm&release=264.0.0&type=5)**  
    Several Health Cloud tables hold the information that is used to aggregate and calculate patient data. Once calculated, this information appears in CRM Analytics dashboards so that your company can make informed care decisions.
- **[Recalculate Patient Risk Scores](https://help.salesforce.com/s/articleView?id=ind.admin_apex_risk_scoring.htm&release=264.0.0&type=5)**  
    You can recalculate patient Centers for Medicare and Medicaid Services (CMS) risk scores in Health Cloud with a batch Apex job using the `HcCMSRiskScoringScheduledJob` class. You can either run the job manually as needed or schedule it. The patient risk scores are updated based on the recalculation results.