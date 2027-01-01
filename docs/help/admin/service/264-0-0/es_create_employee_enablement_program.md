---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: be212b3c0bad08a74500685ccbfdd8d49e77c486619c26c1cae25107b38e238b
title: Create an Employee Enablement Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_create_employee_enablement_program.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_create_employee_enablement_program.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 682a4697ee611e45fa96a8df0a9e43e1a5b92a7fcdf013ab402881265f50e705
description: Create Employee Portal from the Employee Portal template that uses the Enablement pages and components. Then set up your program in Program Builder.
products:
  - Service Cloud
release: "264"
---
# Create an Employee Enablement Program

Create Employee Portal from the Employee Portal template that uses the Enablement pages and components. Then set up your program in Program Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d118393e57">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d118393e57 ">To create an employee enablement program:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d118393e57 ">
              <p>Design and Deliver Enablement Programs </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create and Set Up
                Experiences OR Customize Application OR Member of a supported Experience Cloud
                site</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you create the Employee Portal site and an employee enablement program, review [Considerations for Employee Enablement Program](https://help.salesforce.com/s/articleView?id=service.es_employee_enablement_program_setup_considerations.htm&release=264.0.0&type=5 "Review the considerations about Employee Enablement Program.") for details about required permissions and supported sites.

To include surveys in your employee enablement programs, turn on Surveys in Survey Settings. When cloning the Customer Community Profile, make sure you've turned on Surveys before cloning. Doing this is important to retain access to Surveys. See [Enable Surveys and Configure Survey Settings](https://help.salesforce.com/s/articleView?id=xcloud.task_enable_surveys.htm&language=en_US).

1. Assign permissions for Enablement admins and employees.
2. Add Enablement pages and components to Employee Portal.
3. In Program Builder, create a program and select the site.
    1. On the Enablement Programs page, click **New**.
    2. For Experience Cloud Site, search for Employee Portal where you want to publish the program.
    3. Complete the program with titles, descriptions, and exercises, and then save and publish the program.
4. Assign the program to specific employees, or make the program available for employees to self-enroll.