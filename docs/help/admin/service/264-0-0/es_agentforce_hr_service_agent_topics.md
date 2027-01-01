---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0fdfcbcf4a23e912cae350fa5b6349daa346c8db8b6ae00501409333e83c335b
title: HR Service Subagents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_agentforce_hr_service_agent_topics.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_agentforce_hr_service_agent_topics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efa488da7cd03e9424a9a20c2202350a0396d1a845ae8720688496f1b25feb7e
description: "Get to know the subagents (previously referred to as topics) included in the HR Service Agent template. To get started, identify whether your implementation uses the MuleSoft for Flow: Integration connectors model or a custom integration."
products:
  - Service Cloud
release: "264"
---
# HR Service Subagents

Get to know the subagents (previously referred to as topics) included in the HR Service Agent template. To get started, identify whether your implementation uses the MuleSoft for Flow: Integration connectors model or a custom integration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

## Flow Connector-Based Subagents

Use these subagents for a streamlined, no-code setup using the MuleSoft for Flow Connector path.

- [**Goal Management Subagent:**](https://help.salesforce.com/s/articleView?id=service.hr_svc_goal_mgmt_subagnt.htm&language=en_US)
    
    Handle employee actions related to creating, retrieving, updating, or deleting goal details.

## Standard HR Subagents

These subagents utilize the Standalone path and are managed within the new Agentforce Studio workspace. Depending on the subagent's functional area, they operate using either native Salesforce data or an external third-party integration:

**Standard Subagents Requiring Custom Integration**

The underlying tools for these subagents require a third-party system integration (such as Workday or SAP SuccessFactors) through a custom Mule application. Ensure you have the necessary permissions to use the Mule application.

- [**Employee Direct Deposit Management Subagent:**](https://help.salesforce.com/s/articleView?id=service.es_employee_direct_deposit_management_topic.htm&language=en_US)
    
    Handle employee actions related to fetching or updating direct deposit details.
- [**Employee Leave Management Subagent:**](https://help.salesforce.com/s/articleView?id=service.es_employee_leave_management_topic.htm&language=en_US)
    
    Handle employee inquiries and actions related to leave balance or leave requests.
- [**Employee Expense Management Subagent:**](https://help.salesforce.com/s/articleView?id=service.es_expense_management_topic.htm&language=en_US)
    
    Streamline the expense submission and approval process through the HR Service Portal.
- [**Employee Profile Management Subagent:**](https://help.salesforce.com/s/articleView?id=service.es_employee_profile_management_topic.htm&language=en_US)
    
    Handle employee actions related to updating profile information, such as address, phone number, email address, first name, and last name.

**Subagents with Native Salesforce Functionality**

These subagents run entirely within Salesforce and do not require a custom Mule application or third-party integration to function.

- [**Confidential Case Management Subagent:**](https://help.salesforce.com/s/articleView?id=service.hr_svc_emp_cnfd_rpt_topic.htm&language=en_US)
    
    Handle the secure detection, classification, and reporting of confidential concerns such as harassment, discrimination, and misconduct.
- [**Employee Enablement Program Subagent:**](https://help.salesforce.com/s/articleView?id=service.es_employee_enablement_program_topic.htm&language=en_US)
    
    Handle employee inquiries and actions related to employee enablement programs or tasks.
- [**Manage Employee Resignation Subagent:**](https://help.salesforce.com/s/articleView?id=service.hr_svc_mng_emp_resgn_subagnt.htm&language=en_US)
    
    Handle employee actions related to initiating and tracking resignation requests.
- [**Employee Job Location Management Subagent:**](https://help.salesforce.com/s/articleView?id=service.hr_svc_emp_job_loc_mgmt_subagnt.htm&language=en_US)
    
    Handle employee actions related to requesting and managing job location changes.
- [**Employee Workplace Accommodation Management Subagent:**](https://help.salesforce.com/s/articleView?id=service.hr_svc_emp_wrkplc_accom_mgmt_subagnt.htm&language=en_US)
    
    Handle employee actions related to requesting workplace accommodations and tracking accommodation request status.

- **[Anomaly Correction (Missed Punches) Subagent](https://help.salesforce.com/s/articleView?id=service.hr_svc_anmly_crrctn_subagnt.htm&release=264.0.0&type=5)**  
    Handles flagging and correcting timecard anomalies, such as missed punches, late arrivals, early departures, and missed meal breaks, or logging a new entry the employee forgot to punch.
- **[Compensation And Rewards Management Subagent](https://help.salesforce.com/s/articleView?id=service.hr_svc_comp_rwrd_mgmt_subagnt.htm&release=264.0.0&type=5)**  
    Handles requests related to viewing employee compensation details, total rewards statements, salary breakdowns, bonus calculations, and pay band positioning.
- **[Employee Confidential Reporting Subagent](https://help.salesforce.com/s/articleView?id=service.hr_svc_emp_cnfd_rpt_topic.htm&release=264.0.0&type=5)**  
    Handle the secure detection, classification, and reporting of confidential concerns such as harassment, discrimination, and misconduct.
- **[Employee Direct Deposit Management Subagent](https://help.salesforce.com/s/articleView?id=service.es_employee_direct_deposit_management_topic.htm&release=264.0.0&type=5)**  
    Handle employee actions related to fetching or updating direct deposit details.
- **[Employee Enablement Program Subagent](https://help.salesforce.com/s/articleView?id=service.es_employee_enablement_program_topic.htm&release=264.0.0&type=5)**  
    Handle employee inquiries and actions related to employee enablement programs or tasks.
- **[Employee Expense Management Subagent](https://help.salesforce.com/s/articleView?id=service.es_expense_management_topic.htm&release=264.0.0&type=5)**  
    Streamline the expense submission and approval process through the HR Service Portal.
- **[Employee Job Location Management Subagent](https://help.salesforce.com/s/articleView?id=service.hr_svc_emp_job_loc_mgmt_subagnt.htm&release=264.0.0&type=5)**  
    Handle employee actions related to requesting and managing job location changes.
- **[Employee Leave Management Subagent](https://help.salesforce.com/s/articleView?id=service.es_employee_leave_management_topic.htm&release=264.0.0&type=5)**  
    Handle employee inquiries and actions related to leave balance or leave requests.
- **[Employee Payroll Management Subagent](https://help.salesforce.com/s/articleView?id=service.hr_svc_emp_pyrl_mgmt_subagnt.htm&release=264.0.0&type=5)**  
    Handles requests related to viewing employee pay period schedules and paycheck records for a pay period, including earnings, deductions, taxes, and informational records. Also explains pay variances between periods, identifies paycheck discrepancies, and verifies whether specific pay adjustments or bonuses were applied.
- **[Employee Profile Management Subagent](https://help.salesforce.com/s/articleView?id=service.es_employee_profile_management_topic.htm&release=264.0.0&type=5)**  
    Handle employee actions related to updating profile information, such as address, phone number, email address, first name, and last name.
- **[Employee Workplace Accommodation Management Subagent](https://help.salesforce.com/s/articleView?id=service.hr_svc_emp_wrkplc_accom_mgmt_subagnt.htm&release=264.0.0&type=5)**  
    Handle employee actions related to requesting workplace accommodations and tracking accommodation request status.
- **[Goal Management Subagent](https://help.salesforce.com/s/articleView?id=service.hr_svc_goal_mgmt_subagnt.htm&release=264.0.0&type=5)**  
    Handle employee actions related to creating, retrieving, updating, or deleting goal details.
- **[Manage Employee Cases Subagent](https://help.salesforce.com/s/articleView?id=service.hr_svc_manage_emp_cases_subagnt.htm&release=264.0.0&type=5)**  
    Manages all case-related operations for the logged-in employee, such as creating a new case, listing their own cases, looking up a specific case by its case number, adding a comment to one of their cases, and closing one of their cases.
- **[Manage Employee Resignation Subagent](https://help.salesforce.com/s/articleView?id=service.hr_svc_mng_emp_resgn_subagnt.htm&release=264.0.0&type=5)**  
    Handle employee actions related to initiating and tracking resignation requests.
- **[Manage Employee Tasks Subagent](https://help.salesforce.com/s/articleView?id=service.hr_svc_mng_emp_tasks_subagnt.htm&release=264.0.0&type=5)**  
    Manages all employee task-related operations, such as viewing open tasks, marking tasks as complete, and viewing onboarding wizard summaries.
- **[Onboarding Wizards Subagent](https://help.salesforce.com/s/articleView?id=service.hr_svc_onbrdng_wzrds_subagnt.htm&release=264.0.0&type=5)**  
    Handles HR user queries related to onboarding wizards and programs available in HiBob.
- **[Paychex Direct Deposit Management Subagent](https://help.salesforce.com/s/articleView?id=service.hr_svc_pchx_dir_dpst_mgmt_subagnt.htm&release=264.0.0&type=5)**  
    Handles requests related to managing direct deposit details for employees who use Paychex. Fetches account number, account type, routing number, payment type, value, priority, and start date information, and updates the value or payment type on a direct deposit.
- **[Shift Swap Subagent](https://help.salesforce.com/s/articleView?id=service.hr_svc_shft_swp_subagnt.htm&release=264.0.0&type=5)**  
    Handles employee requests to swap shifts with coworkers via Deputy, including finding eligible employees for shift swapping and submitting shift swap requests.