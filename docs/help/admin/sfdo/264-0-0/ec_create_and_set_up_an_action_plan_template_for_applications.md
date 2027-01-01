---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c36b9309f07a62a0ced29064d2c77770f08ba3be04724a60aaea37d0e3f2d3ed
title: Create and Set Up an Action Plan Template for Applications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_and_set_up_an_action_plan_template_for_applications.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_and_set_up_an_action_plan_template_for_applications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9af5b39674ed6801dfe9bc57b85be03abaae7858aa8f2b160f1974b11fe37bd8
description: Create an action plan template to represent your application, add each application stage definition record as tasks to your action plan template, and assign the template to a Program Term Application Timeline record.
products:
  - Education
release: "264"
---
# Create and Set Up an Action Plan Template for Applications

Create an action plan template to represent your application, add each application stage definition record as tasks to your action plan template, and assign the template to a Program Term Application Timeline record.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To create and set up an action plan template for applications: | Education Cloud Full Access |

Watch the video to see how to set up an action plan template for your application.

If you aren’t able to watch the view in full screen, open the video on a new tab: [Create Applications with Salesforce for Education: Create an Action Plan Template](https://salesforce.vidyard.com/watch/VbQArxBxVKcTWibBVQLMft).

- **[Create an Action Plan Template](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_and_set_up_an_action_plan_template_for_applications.htm&release=264.0.0&type=5)**  
    Create an action plan template to represent your application. A separate action plan template is required for each application that you create, but you can use a single action plan template for multiple programs.
- **[Add Tasks to Your Action Plan Template](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_and_set_up_an_action_plan_template_for_applications.htm&release=264.0.0&type=5)**  
    Assign each application stage definition record to your action plan template.
- **[Assign Your Action Plan Template to a Program Term Application Timeline](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_and_set_up_an_action_plan_template_for_applications.htm&release=264.0.0&type=5)**  
    Add the action plan template that represents your application to a program term application timeline record.

## Create an Action Plan Template

Create an action plan template to represent your application. A separate action plan template is required for each application that you create, but you can use a single action plan template for multiple programs.

1. From the App Launcher, find and select **Action Plan Templates**.
2. Click **New**.
3. Enter a name for the action plan template.
    
    For example, Undergraduate Application.
4. If required, enter a description for the action plan template.
5. Select **Industries** as the action plan template.
6. Select **Preliminary Application Reference**. as the target object.
7. Save your changes.

## Add Tasks to Your Action Plan Template

Assign each application stage definition record to your action plan template.

1. From the App Launcher, find and select **Action Plan Templates**.
2. Click your action plan template.
3. Click **New Individual Application Task**.
4. Enter a name for the individual application task, such as Profile Stage.
5. Find and select the application stage definition associated with this task. For example, **Profile Stage**.
6. To make this task mandatory for the application, select **Required**.
7. Save your changes.
8. Repeat this process for each stage of the application.
9. To change the order of the stages, click **Reorder**, drag the stages to the desired position, and save your changes.
10. Click **Publish Template**.

## Assign Your Action Plan Template to a Program Term Application Timeline

Add the action plan template that represents your application to a program term application timeline record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Make sure that you create Program Term Application Timeline records for your application. See [Create Supporting Records for Applications](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_supporting_records_for_applications.htm&release=264.0.0&type=5 "Create the required records for the application process in Education Cloud.").

1. From the App Launcher, find and select **Program Term Application Timelines**.
2. Click a program term application timeline record.
3. Click ![Actions Menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/actionsmenu.png), and then select **Edit**.
4. For Action Plan Template Version, find and select your action plan template.
5. Save your changes.