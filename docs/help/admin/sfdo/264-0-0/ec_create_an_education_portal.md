---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4c3c28e4b59e76fc33924c11ffe0338156d5e014288864584e1d5fc45893a37
title: Create an Education Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_create_an_education_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_create_an_education_portal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2dc067e30cd98d8944f0fbab057385d0e4ac982b4923212025e11c84857e4d39
description: Build a portal for your applicants, students, and alumni to access your institution's services.
products:
  - Education
release: "264"
---
# Create an Education Portal

Build a portal for your applicants, students, and alumni to access your institution's services.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To create an education portal: | Education Cloud Full Access |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note To create an Experience Cloud site, you must enable Digital Experiences for your org and register the domain. See [Enable Digital Experiences](https://help.salesforce.com/s/articleview?id=experience.networks_enable.htm&type=5).

1. From Setup, in the Quick Find box, find and select **All Sites** under Digital Experiences.
2. On the Digital Experiences page, click **New**.
3. On the Lightning Experience guided flow, choose the **Education Portal** template. Alternatively, you can choose Build Your Own to develop a custom site.
4. Click **Get Started**.
5. Provide a name for the site and click **Create**.
6. Click **Administration**.
7. Click **Members**.
8. Add System Administrator and all of your community profiles to the Selected Profiles section.
9. Save your changes.

Use Experience Builder to customize and add features. See [Customize Sites with Experience Builder](https://help.salesforce.com/s/articleview?id=experience.community_designer_overview.htm&type=5).

If you have the required permissions but encounter errors while creating an Experience Cloud site, verify that your org has these Apex classes. To see your Apex classes, from Setup, in the Quick Find box, enter Apex Classes, and then select **Apex Classes**.

- `SiteLoginController`
- `SiteLoginControllerTest`
- `SiteRegisterController`
- `SiteRegisterControllerTest`

If your org doesn't have all of the required Apex classes, retrieve the missing classes from another org, such as a sandbox, and then deploy them to your org. See [Choose Your Tools for Developing and Deploying Changes](https://help.salesforce.com/s/articleView?id=platform.code_tools_ant.htm&type=5&language=en_US).