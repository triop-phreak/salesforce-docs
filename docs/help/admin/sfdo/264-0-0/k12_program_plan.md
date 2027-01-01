---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a981062d098d19b757619a80bf78a10f4a38b1ff854c2691a888de348e3554d0
title: Program Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/k12_program_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.k12_program_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f942fa0c7467bbd6b82f999efc1002ebbe26429bf596ac8b8deda03308dcd63
description: Program Plan represents the course of study required to fulfill the requirements of an Academic Program (Account).
products:
  - Education
release: "264"
---
# Program Plan

Program Plan represents the course of study required to fulfill the requirements of an Academic Program (Account).

- **[Sample Uses for Program Plan](https://help.salesforce.com/s/articleView?id=sfdo.k12_program_plan.htm&release=264.0.0&type=5)**  
    The Program Plan object represents a snapshot in time of the requirements for a specific student cohort enrolling in an Academic Program. The program itself tends to be a reliable offering year after year, while the requirements for completion tend to evolve over time. Use Program Plan along with the Academic Program (Account) record type and the Plan Requirement object to manage your requirements data.
- **[Configure Program Plan](https://help.salesforce.com/s/articleView?id=sfdo.k12_program_plan.htm&release=264.0.0&type=5)**  
    Set up and maintain the Program Plan object in K-12 Architecture Kit.
- **[Create a Program Plan Record](https://help.salesforce.com/s/articleView?id=sfdo.k12_program_plan.htm&release=264.0.0&type=5)**  
    Typically, your institution has already created Academic Program records to represent all of the programs on offer. Now, for a given Academic Program, create a Program Plan record for the current academic year, or perhaps for a previous or future academic year.
- **[Things to Know About Maintaining Program Plan Data](https://help.salesforce.com/s/articleView?id=sfdo.k12_program_plan.htm&release=264.0.0&type=5)**  
    By default, Program Plan records are related to Academic Program records, Plan Requirement records, and Program Enrollment records.

## Sample Uses for Program Plan

The Program Plan object represents a snapshot in time of the requirements for a specific student cohort enrolling in an Academic Program. The program itself tends to be a reliable offering year after year, while the requirements for completion tend to evolve over time. Use Program Plan along with the Academic Program (Account) record type and the Plan Requirement object to manage your requirements data.

- University—Represent the academic plan for a degree or credential offering. For example, a Biology Catalog Year 2017/2018 Program Plan record represents a snapshot in time of the requirements for a specific student cohort enrolling in the BS Biology Academic Program.
- K-12—Represent the academic plans for a student's post-graduation path. For example, Program Plan records such as College Prep Plan, Vocational Plan, and Life Skills Plan can be created for students enrolling in a Graduation Academic Program.

Thanks to Adeline Moore, one of our community members, for the EDA idea that inspired several discussions (in the Hub and during the 2017 London Sprint) and led to the development of this feature.

## Configure Program Plan

Set up and maintain the Program Plan object in K-12 Architecture Kit.

- **[Initial Configuration for Program Plan](https://help.salesforce.com/s/articleView?id=sfdo.k12_program_plan.htm&release=264.0.0&type=5)**  
    It's essential to understand how to manage Program Plan data and configure related settings.

### Initial Configuration for Program Plan

It's essential to understand how to manage Program Plan data and configure related settings.

Review these resources to make sure you have the full picture.

- Various Table-Driven Trigger Management (TDTM) rules control the creation, update, and deletion of Program Plan records and related records. Review the classes affecting the Program Plan object in [Apex Class Descriptions for EDA](https://help.salesforce.com/s/articleview?id=sfdo.eda_apex_class_descriptions.htm).

## Create a Program Plan Record

Typically, your institution has already created Academic Program records to represent all of the programs on offer. Now, for a given Academic Program, create a Program Plan record for the current academic year, or perhaps for a previous or future academic year.

1. Go to the Program Plans tab and click **New**. If you don't see the tab, find it from the App Launcher.
2. Enter relevant details, noting these fields in particular.
    
    ![Fields filled out on a new Program Plan record, including the Program Plan Name, Biology Catalog Year 2017/2018.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-k12_architecture_kit-264-0-0-production-enus/c0061919-e267-4a69-9872-0928111e94a7/resources-product/images/program_plan_record_new.png)
    - Program Plan Name—Enter a name representing a versioned set of degree requirements, such as Biology Catalog Year 2017/2018. In this example, it represents the current academic year’s plan and requirements for earning an undergraduate Biology degree. For the next year, create a separate Program Plan record, Biology Catalog Year 2018/2019, to represent the latest plan and requirements.
    - Account—Start typing the name of the Academic Program, and select it when you see it suggested. For example, BS Biology.
    - Start Date and End Date—Specify the plan's effective dates, which are typically bookended by the first date when students can enroll in the Academic Program, and the last possible date of enrollment eligibility.
    - Status—If the plan still applies to some enrollees, select **Current**. Otherwise, select **Archive**.
    - Version—Enter additional version information that's not reflected in the Program Plan Name.
    - Is Primary—If this Program Plan is in effect for current enrollees, select **Is Primary**. Doing so automatically deselects the Is Primary field on a previous year's Program Plan and relates this Program Plan record to students' Program Enrollment records, so that new enrollees are always assigned the most current catalog of degree requirements.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-k12_architecture_kit-264-0-0-production-enus/c0061919-e267-4a69-9872-0928111e94a7/images/icon_note.png)
        
        Note After a Program Plan is assigned to a student, it remains in effect for the duration of the student's enrollment in the program—even if subsequently a new plan is marked Primary and new enrollees are assigned the new plan. In other words, changing the Primary setting for a Program Plan doesn't affect previously assigned enrollees.
3. Click **Save**.

## Things to Know About Maintaining Program Plan Data

By default, Program Plan records are related to Academic Program records, Plan Requirement records, and Program Enrollment records.

EDA K-12 Architecture Kit validates deletion of related records to prevent orphaned data.

- Before deleting an Academic Program record or a Program Enrollment record, you must first delete any related Program Plans.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-k12_architecture_kit-264-0-0-production-enus/c0061919-e267-4a69-9872-0928111e94a7/images/icon_tip.png)
    
    Tip It's easiest to edit these related records from the Program Plans related list.

- Before deleting a Program Plan record, you must first delete any related Plan Requirement records (including Plan Requirements nested under parent Plan Requirements).
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-k12_architecture_kit-264-0-0-production-enus/c0061919-e267-4a69-9872-0928111e94a7/images/icon_tip.png)
    
    Tip It's easiest to edit these related records from the Plan Requirements related list.