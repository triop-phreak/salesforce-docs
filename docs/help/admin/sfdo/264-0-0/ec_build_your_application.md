---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68115c09318cbf455f1da1846c720239b8cfaa49190ed98063b264c5d6b1dac5
title: Build Your Application
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_build_your_application.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_build_your_application.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a435a7947ceee8e52f708ee12a8c2476123714c8ccbd49c5db54537aa3dab13c
description: Create Application Render Method records and Application Render Method Assignment records to build your application. Application render method records identify the Omniscript or Flexcard used to collect or show information. Application Render Method Assignment records link Application Render Methods with Application Stage Definitions.
products:
  - Education
release: "264"
---
# Build Your Application

Create Application Render Method records and Application Render Method Assignment records to build your application. Application render method records identify the Omniscript or Flexcard used to collect or show information. Application Render Method Assignment records link Application Render Methods with Application Stage Definitions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To create application render method and application render method assignment records: | Education Cloud Full Access |

Watch the video to see how to use Application Render Method records and Application Render Method Assignment records with your application.

If you aren’t able to watch the view in full screen, open the video on a new tab: [Create Applications with Salesforce for Education: Build Your Application](https://salesforce.vidyard.com/watch/rd5eJMTv1sKQ9iVpRusZtg).

- **[Create Application Render Method Records](https://help.salesforce.com/s/articleView?id=sfdo.ec_build_your_application.htm&release=264.0.0&type=5)**  
    Create application render method records for each Omniscript and Flexcard that you want to use in your application.
- **[Create Application Render Method Assignment Records](https://help.salesforce.com/s/articleView?id=sfdo.ec_build_your_application.htm&release=264.0.0&type=5)**  
    Create application render method assignment records to connect your application stage definitions to their corresponding application render methods.

## Create Application Render Method Records

Create application render method records for each Omniscript and Flexcard that you want to use in your application.

1. From the App Launcher, find and select **Application Render Methods**.
2. Click **New**.
3. Enter a name for the application render method. For example, Profile Omniscript.
4. For Method Record, select **Omni Process**, and then find and select your copy of the Omniscript or Flexcard that you previously created.
5. For Method Type, select an option that matches the Omni Process that you previously selected.
    
    - Omniscript
    - Flexcard
6. For Usage Type, select **Recruitment and Admissions**.
7. Save your changes.
8. Similarly, create application render method records for each Omniscript and Flexcard.

## Create Application Render Method Assignment Records

Create application render method assignment records to connect your application stage definitions to their corresponding application render methods.

1. From the App Launcher, find and select **Application Render Method Assignments**.
2. Click **New**.
3. Enter a name for the application render method assignment.
    
    For example, Profile Stage.
4. To make this assignment active, select **Active**.
5. For Application Render Method, find and select the application render method associated with this assignment. For example, **Profile Omniscript**.
6. For Application Component, select the application stage definition that corresponds to the application render method that you selected.
7. Save your changes.
8. Similarly, create application render method assignment records for each application stage definition.