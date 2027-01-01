---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58cb6bc8dd6ff3df7c9498955151ff05ffa7ea4240ffdd4743f08540ad22f439
title: Remote Monitoring Patients
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_remote_monitoring.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_remote_monitoring.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf9a80b97d6ca5608b53a73794e7b907328ecb8c80f59f3c669381a14770a18d
description: With Remote Monitoring, care coordinators can create a reliable and personalized connection with patients, motivate them on their healthcare journey, and personalize care metric targets for each patient, making it easy to correlate care metrics and identify healthcare gaps. Charts that show biometric data and health metrics such as heart rate, blood glucose levels, or weight, help care coordinators track patient health with minimal effort. When a patient’s biometric data is out of range, care coordinators can proactively engage with patients.
products:
  - Health
release: "264"
---
# Remote Monitoring Patients

With Remote Monitoring, care coordinators can create a reliable and personalized connection with patients, motivate them on their healthcare journey, and personalize care metric targets for each patient, making it easy to correlate care metrics and identify healthcare gaps. Charts that show biometric data and health metrics such as heart rate, blood glucose levels, or weight, help care coordinators track patient health with minimal effort. When a patient’s biometric data is out of range, care coordinators can proactively engage with patients.

![Care observations and remote monitoring charts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/226_rn_hc_remote_monitoring.png)

Remote Monitoring brings multiple benefits to different verticals in the healthcare industry, including:

- **For the healthcare consumer:** Build trust with providers with more value-based, personalized interactions addressing root causes.
- **For the care coordinator**
    - Build trust with patients through more personalized, informed, and evidence-based interactions.
    - Employ auto-created tasks, care gaps, or cases when patient biometric data is out of range.
    - Spend more time giving useful information to patients than collecting data to identify problems.
    - Improve operational efficiency with fewer care coordinator calls.
- **For the Provider and Payer business**
    - Reduce preventable readmissions and emergency department services.
    - Shift responsibilities to non-clinical providers to free up clinician time.
    - Reduce risk in misdiagnosis or not catching social determinants of health in time.
    - Reduce overall spending on chronic disease.
- **For the Medical Device business:** Enable easier integration with providers and payers.

- **[Set Up Remote Monitoring in Health Cloud](https://help.salesforce.com/s/articleView?id=ind.admin_remote_monitoring_setup.htm&release=264.0.0&type=5)**  
    Create code sets, units of measure, and care metric targets to set up remote monitoring. Enable care coordinators to remotely monitor health metrics by displaying care observations and remote monitoring charts on the patient’s account page.
- **[Map External Fields to Health Cloud for Remote Monitoring](https://help.salesforce.com/s/articleView?id=ind.admin_config_care_system_field_mappings_rm.htm&release=264.0.0&type=5)**  
    To use APIs to create care observations from external systems, you can map source system fields to Health Cloud target objects and fields.
- **[Register and Ship Remote Monitoring Devices](https://help.salesforce.com/s/articleView?id=ind.admin_registerdevice_createshippingrequest_rm.htm&release=264.0.0&type=5)**  
    Help patients stay on course with their care metric targets by registering healthcare devices or creating a shipping request to deliver devices to them. Care Coordinators can then track biometric data from these devices, identify healthcare gaps, and engage with patients for follow-ups.
- **[Set Up Care Observation Triggers](https://help.salesforce.com/s/articleView?id=ind.set_up_care_observation_trigger.htm&release=264.0.0&type=5)**  
    Use process builder to create care observation triggers when a patient’s care observations don’t meet the care metric target conditions. You can create a trigger to post on Chatter or send an email to notify the user about care observations that fall out of range.
- **[Work with a Patient’s Remote Monitoring Data](https://help.salesforce.com/s/articleView?id=ind.hc_remote_monitoring.htm&release=264.0.0&type=5)**  
    Remote Monitoring allows you to create a reliable and personalized connection with patients to motivate them on their healthcare journey. Learn how to create care observations, personalize care metric targets, track and analyze patient health data, and register and ship remote monitoring devices.