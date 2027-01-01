---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbdd9144617c904706cdb53562c7696adc1ede29bc29838b63983f2bb7906803
title: Assign Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ac_staff_requirements_assign.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ac_staff_requirements_assign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1abac96d16c5631a9b90f956822695b9410836caa63de0f20a6ec54808e21fda
description: You can assign requirements directly from an application. Say an applicant makes a mistake or changes their mind about what degree program to apply for. That might mean additional requirements are needed. Or maybe your institution handles a small amount of applications and you assign requirements individually.
products:
  - Education
release: "264"
---
# Assign Requirements

You can assign requirements directly from an application. Say an applicant makes a mistake or changes their mind about what degree program to apply for. That might mean additional requirements are needed. Or maybe your institution handles a small amount of applications and you assign requirements individually.

In Admissions Connect, requirements are Action Plans, which are created from Action Plan Templates that include the details of the requirements. Your admissions team defines the Action Plan Templates for your institution. To assign requirements, you’ll add an Action Plan to an application.  

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/images/icon_note.png)

Note Your Admissions Connect administrator must configure this functionality. If you can’t complete the steps below, ask your administrator for help. 

1. From the app, open an Application record.
2. Click the **Related** tab.
3. In the list of Action Plans, click **New Plan**.
    
    ![Action Plans related list with a callout on the New Plan button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/admissions_connect/images/action_plan_assign_new_plan.png)
4. Fill out the details for the plan.
    
    Name
    
    Give the plan a name. We recommend naming the plan the same name as the Action Plan Template. 
    
    Start Date
    
    Enter a start date for this plan, which might be today's date.
    
    Action Plan Template
    
    Enter the name of a template.
    
    Target Record:
    
    Leave as-is. The application record is automatically linked for you. 
    
    Skip Nonwork Days for Tasks
    
    Leave as-is, unless your admissions team decides otherwise.
    
    Status
    
    Select a status for the plan.
5. Click **Next**.
6. Review the Tasks and Document Checklist Items associated with the plan, then save your changes.

Refresh the application page to see the new requirements listed in the Application Checklist. The Action Plan also shows up in the Action Plans related list (where you clicked the New Plan button) and in the navigation tree on the Application Review page. 

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-admissions_connect-264-0-0-production-enus/efc3e3fb-cfcf-436a-a782-ff0177e48ebc/images/icon_note.png)

Note The Action Plans related list has some known issues. The Status field in the list doesn't update when all child Action Plan Items are completed. In addition, the Task Completed field doesn't update when Document Checklist Items are completed. 

See Also: