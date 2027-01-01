---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f7b2ae8f3c9901b7d26910c30c07ebaa064706ae4e480ceb014573ace56287b
title: Reduce Patient No-Shows with CRM Analytics Prediction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/set_up_einstein_analytics_prediction.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.set_up_einstein_analytics_prediction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31ea42d7f995a247f0d250f97931206d05f72bae40adf2dc53af9b083b02b133
description: Intelligently highlight the days and times a patient is most likely to attend based on the history of similar people by using the CRM Analytics Prediction for Intelligent Appointment Management add-on. When you identify ideal appointment times up front, you increase the likelihood of patients showing up for their appointments, save your staff from spending time on coordinating reschedules, and maximize your healthcare providers’ time.
products:
  - Health
release: "264"
---
# Reduce Patient No-Shows with CRM Analytics Prediction

Intelligently highlight the days and times a patient is most likely to attend based on the history of similar people by using the CRM Analytics Prediction for Intelligent Appointment Management add-on. When you identify ideal appointment times up front, you increase the likelihood of patients showing up for their appointments, save your staff from spending time on coordinating reschedules, and maximize your healthcare providers’ time.

CRM Analytics Prediction for Intelligent Appointment Management is available for provider scheduling only, not asset scheduling or multi-resource scheduling.

## Legal Disclaimer

CRM Analytics Prediction for Intelligent Appointment Management is solely intended to help you provide quality care to your patients by giving you insights about appointment scheduling and attendance for your patient population. It’s not intended to be used for any other purpose. For example, don’t use this feature for any purposes related to healthcare reimbursement by health insurers, or for inferring health status or behaviors or patients or other care recipients.

Use CRM Analytics Prediction for Intelligent Appointment Management in compliance with the Health Insurance Portability and Accountability Act (HIPAA) and other health privacy laws. In particular, HIPAA contains a “minimum necessary” requirement that mandates what information a healthcare organization’s employees and contractors can see. These individuals must only access the minimum amount of Protected Health Information (PHI) necessary to perform their job functions.

CRM Analytics Prediction for Intelligent Appointment Management may expose PHI for all patients within your organization. Only grant feature access to individuals who have a valid need to know the PHI of all individuals your organization treats. For example, limit access to organization staff members or personnel that are: (i) responsible for appointment scheduling and administration; and (ii) can see PHI for all individuals. It is your responsibility to determine which individuals within your organization can access this feature and then to set the appropriate permissions. As a default, this feature is unavailable to licensed Health Cloud users.

## Get Started

1. **[Assign Admin Permission Sets for CRM Analytics Prediction](https://help.salesforce.com/s/articleView?id=ind.assign_the_einstein_admin_permission_sets.htm&release=264.0.0&type=5)**  
    To support users with CRM Analytics Prediction, you need the CRM Analytics Plus Admin and the HealthCare Analytics Admin permission sets.
2. **[Grant Schedulers Access to Appointment Time Predictions](https://help.salesforce.com/s/articleView?id=ind.assign_the_requisite_permission_set_to_the_user.htm&release=264.0.0&type=5)**  
    Assign the CRM Analytics Plus User permission set to all users responsible for scheduling appointments so that they can see the best times to schedule appointments.
3. **[Grant the Integration User Access to Required Fields](https://help.salesforce.com/s/articleView?id=ind.analytics_user_read_only_status_reason.htm&release=264.0.0&type=5)**  
    To create a prediction model for appointment recommendations, the Analytics Cloud Integration User profile requires read-only access to the Status Reason field in the Service Appointment object.
4. **[Create a CRM Analytics App for Attendance Prediction](https://help.salesforce.com/s/articleView?id=ind.create_a_tableau_crm_app.htm&release=264.0.0&type=5)**  
    To provide predictions for appointment management, you need a CRM Analytics App. This app is where Einstein calculates the patient’s likelihood to attend.
5. **[Examine Attendance Insights and Predictions](https://help.salesforce.com/s/articleView?id=ind.examine_attendance_insights_and_predictions.htm&release=264.0.0&type=5)**  
    Examine the insights and predictions that Einstein Discovery offers based on your Health Cloud dataset.
6. **[Identify the Prediction ID](https://help.salesforce.com/s/articleView?id=ind.identify_the_prediction_id.htm&release=264.0.0&type=5)**  
    Identify the prediction ID that’s used in configuring Intelligent Appointment Management.
7. **[Modify the Intelligent Appointment Management Configuration for Einstein Discovery](https://help.salesforce.com/s/articleView?id=ind.modify_the_appointment_management_configuration.htm&release=264.0.0&type=5)**  
    To use Einstein Discovery predictions, add Attendance Threshold Percent and Best Time Slots Definition values to the Intelligent Appointment Management configuration.
8. **[Update Appointment Prediction Model Records](https://help.salesforce.com/s/articleView?id=ind.update_the_records.htm&release=264.0.0&type=5)**  
    The CRM Analytics Prediction add-on uses Health Cloud records to create an appointment prediction model. The data model can use records up to 730 days old. To keep the model up to date, run a dataflow to refresh the model with new records.