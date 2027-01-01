---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c13d9f44f09e7ac0a2f4c4199f747813abaf1a01b2dcc18ae4fef59afd32ffe
title: Set Up an Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_rebates_adv_setup_experience_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_rebates_adv_setup_experience_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea25e77b094f68cca8ea30f800ac43bb3352397bafa8063bc4924dcc6252a86b
description: Set up Experience Cloud to give your partners access to view rebate programs and accrual information.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Set Up an Experience Cloud Site

Set up Experience Cloud to give your partners access to view rebate programs and accrual information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions that have Rebate and Accrual Management Advanced enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9191e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9191e61 ">To create an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9191e61 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9191e61 ">To set up Rebate and Accrual Management Advanced:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9191e61 ">Rebate and Accrual Management Advanced Admin permission set</td>

          </tr>
        </tbody>
      </table>

**Create the Experience Cloud Site**: To set up sites, ensure that you have enabled Experience Cloud in your org and the Partner User profile is set up. See [Set Up an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_setup_maintain_communities.htm&type=5&language=en_US) for more details on the configuration of a site. To use the predefined Manufacturing Experience Cloud template, follow these steps.

1. From Setup, enter Sites in the Quick Find box, and select All Sites under Digital Experiences.
2. Click **New**.
3. Select the Manufacturing template and click **Get Started**.
4. Enter a name for the site and click **Create**. Also enter the domain name.
5. On the landing page, click **Builder** to customize and design the workspace for partners.
6. Click **Publish** to finalize your changes.
    
    To learn how to style your site, create and customize pages, add branding, and create role-based experiences, see [Customize Sites with Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_designer_overview.htm&type=5&language=en_US). You can also use an existing Experience Cloud site in your org. If you use an existing site, add new pages or customize existing pages to display rebate programs and accrual information for partner users.

**Configure Partner Access and Permissions**: After creating the Experience Cloud site, configure user access, permission sets, and sharing rules to control what partners can view.

- Assign the Rebate and Accrual Management Advanced for Experience Cloud Users permission set to partner users who need to view accrual information.
- Configure sharing set for the following objects to grant partner users access to their rebate data:
    - Rebate Program
    - Rebate Program Member
    - Program Rebate Type
    - Program Rebate Type Accrual Source
    - Rebate Program Accrual Period
    - Program Rebate Type Accrual
- Set up object-level and record-level security to ensure partners can only view programs they're enrolled in.
- Test the configuration by logging in as a partner user to verify they can view accrual information for their enrolled programs.