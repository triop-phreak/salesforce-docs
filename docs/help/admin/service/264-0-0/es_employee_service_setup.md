---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3138369c871a62156238444ab55ada687e92851b649eb5305074ac88d540c150
title: HR Service Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_employee_service_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_employee_service_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0412f447fb2d379cda18a0c3ab8433ca799e1c6ec46dd5d18b2bd76d2388abed
description: "Integrate HR Service with external systems and assign user permissions. Set up the different portals and the console: Employee Portal for employee self-service, the HR service delivery app (HR Service Console), and Alumni Portal for alumni engagement."
products:
  - Service Cloud
release: "264"
---
# HR Service Setup

Integrate HR Service with external systems and assign user permissions. Set up the different portals and the console: Employee Portal for employee self-service, the HR service delivery app (HR Service Console), and Alumni Portal for alumni engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

HR Service includes these Einstein predictive features:

- Einstein Article Recommendations
- Einstein Case Classification
- Einstein Case Wrap-Up

See [Suggest Articles with Einstein Article Recommendations](https://help.salesforce.com/s/articleView?id=service.einstein_article_recommendations_introduction.htm&type=5&language=en_US) and [Autofill Case Fields with Einstein Case Classification Apps](https://help.salesforce.com/s/articleView?id=service.cc_service_what_is.htm&type=5&language=en_US).

- **[Onboard Employees with Unified Employee License](https://help.salesforce.com/s/articleView?id=service.hr_svc_onbrd_emp_with_uel.htm&release=264.0.0&type=5)**  
    Unified Employee License (UEL) is Salesforce’s standard license for employee use cases, simplifying employee access while enabling wall-to-wall coverage across the organization. By replacing fragmented employee licenses with a single, right-sized model, UEL streamlines administration, supports seamless employee onboarding, and unlocks modern platform capabilities. UEL offers manager provisioning, along with support for Agentforce actions, employee provisioning, Unified Catalog items, and employee enablements to help employees and managers work efficiently at scale.
- **[Configure the Reports To Field on Person Account](https://help.salesforce.com/s/articleView?id=service.es_configure_the_reports_to_field_on_person_account.htm&release=264.0.0&type=5)**  
    To associate a manager with an employee, turn on the Reports To field on the Person Account object. This is a required step for HR Service setup.
- **[Migrate from Customer Community Plus to Unified Employee License](https://help.salesforce.com/s/articleView?id=service.hr_svc_migrate_ccp_to_uel.htm&release=264.0.0&type=5)**  
    Migrate your Customer Community Plus (CCP) users to the Unified Employee License (UEL) to streamline administration by establishing employees as first-class, standard Salesforce users. This migration simplifies employee onboarding, provides consistent organizational coverage, and enables modern platform capabilities across IT Service, HR Service, and Slack collaboration. Migrating to UEL also eliminates hierarchical disruptions where reporting lines were restricted by license type.
- **[Set Up HR Service with Salesforce Go](https://help.salesforce.com/s/articleView?id=service.hr_svc_sf_go_intro.htm&release=264.0.0&type=5)**  
    Salesforce Go simplifies service setup by providing an intuitive, streamlined platform to configure and deploy your service operations quickly and efficiently. You can leverage Salesforce Go features, feature sets, and tailored solution bundles to rapidly configure and deploy your service offerings with precision and scale.
- **[HR Service Data Model](https://help.salesforce.com/s/articleView?id=service.es_employee_service_datamodel.htm&release=264.0.0&type=5)**  
    At the heart of the HR Service solution is the HR Service data model. The data model comprises several Salesforce objects for storing information about your company's employees.
- **[HR Service Integration with External Systems](https://help.salesforce.com/s/articleView?id=service.es_employee_service_integration_with_external_systems.htm&release=264.0.0&type=5)**  
    Through MuleSoft Direct, HR Service integrates with external systems, such as human capital management systems, to read data and to create or update employee records. The integration eliminates manual record creation, improves the quality of data, and ensures the efficient delivery of HR services.
- **[Employee Data Import in CSV Format](https://help.salesforce.com/s/articleView?id=service.es_advanced_csv_data_import.htm&release=264.0.0&type=5)**  
    Use advanced CSV Data Import to create employee records in HR Service. You can import employee data through a CSV file into the Employee and Person Account objects.
- **[Manage Requests and Tickets with the Employee Service Slack App](https://help.salesforce.com/s/articleView?id=service.es_employee_service_slack_app.htm&release=264.0.0&type=5)**  
    Employees can report issues and track tickets within the Employee Service Slack app. Employees can easily ask for and track service requests and incidents. They can also stay up-to-date with real-time notifications every time their case changes.
- **[Employee Portal Setup](https://help.salesforce.com/s/articleView?id=service.es_employee_hub_set_up.htm&release=264.0.0&type=5)**  
    Assign permissions to your employees to access the Employee Portal site. Create and configure Employee Portal to meet your organization's needs. To allow your employees to search for knowledge articles and contact support, set up knowledge articles, configure Email-to-Case and Web-to-Case, and set up these Service channels: voice, email, and messaging. Configure manager approval to manage employee requests.
- **[HR Service Console Setup](https://help.salesforce.com/s/articleView?id=service.es_hr_service_workspace_set_up.htm&release=264.0.0&type=5)**  
    Assign permissions to your service representatives. Configure the dashboard and reports, create compact layouts for the Person Account and Contact objects, configure the Employee Profile Card and Employee Details components, set up the Person Account page, and configure Salesforce Knowledge.
- **[Alumni Portal Setup](https://help.salesforce.com/s/articleView?id=service.es_ap_set_up.htm&release=264.0.0&type=5)**  
    Assign permissions to your alumni to access the Alumni Portal site. Create and configure Alumni Portal to meet your organization's needs. To allow your alumni to search for knowledge articles and contact support, set up knowledge articles, configure Email-to-Case and Web-to-Case, and set up these Service channels: voice, email, and messaging. To support alumni networking, set up Alumni Directory.
- **[HR Service Agent Setup](https://help.salesforce.com/s/articleView?id=service.es_hr_service_agent_setup.htm&release=264.0.0&type=5)**  
    Setting up the HR service agent involves some important steps, including turning on Einstein and Agentforce and creating an agent from the HR Service Agent template. Your employees can use the agent to check leave balance, get direct deposit details, get enablement program details, submit expense claims, submit leave requests, update profile information, and update direct deposit details.
- **[Migrate from Work.com to HR Service (For UEL Users)](https://help.salesforce.com/s/articleView?id=service.hr_svc_migrate_from_work_com_to_hr_service.htm&release=264.0.0&type=5)**  
    HR Service is a comprehensive redesign of Work.com. Migrating from Work.com to HR Service involves data migration from the Work.com data model to the HR Service data model. The migration retains the PUL-to-PUL user mapping. PUL (Platform User License) users are not migrated to UEL (Unified Employee License) users.
- **[Migration from Work.com to HR Service (For CCP Users)](https://help.salesforce.com/s/articleView?id=service.es_migration_from_workdotcom_to_employee_service.htm&release=264.0.0&type=5)**  
    HR Service is a comprehensive redesign of Work.com. Switching from Work.com to HR Service involves data migration from the Work.com data model to the HR Service data model.