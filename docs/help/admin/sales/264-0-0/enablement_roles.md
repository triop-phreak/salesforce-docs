---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fda729a0028df9468784030a1fade22b5acecb090c3dddb432a8db5996da0ab
title: Enablement Team Roles and Responsibilities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/enablement_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.enablement_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 623f6d8e0d4ad143833e3deea360053396a7231a7258f2504eaa1f2b222753a5
description: Multiple disciplines collaborate to define, build, and track Enablement programs. Identify colleagues who can take on these roles so that your Salesforce admin can assign permissions appropriately.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Enablement Team Roles and Responsibilities

Multiple disciplines collaborate to define, build, and track Enablement programs. Identify colleagues who can take on these roles so that your Salesforce admin can assign permissions appropriately.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Einstein 1 Sales Edition</strong> Editions for an additional cost</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement Lite is available with Sales in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Partner Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions for an additional cost. A <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;language=en_US" target="_blank">supported PRM add-on license</a> is required.</td></tr></tbody></table>

The complexity of your Enablement goals and size of your team determine how these roles work for you. In some cases, one person can fulfill multiple responsibilities. For others, a team of collaborators is needed. Not all of these roles are required to use Enablement. But it can be nice to rely on these folks if they’re available.

## Business Operations Expert

This role helps identify the business outcomes that you want Enablement programs to focus on. They help determine how day-to-day work affects your revenue goals and how to build Enablement measures that track activity related to those goals.

This role isn’t required to build Enablement programs in Salesforce, but you can give them permissions as needed.

## Channel Account Manager

For Partner Enablement programs, this role helps plan content and experiences that support partners, who take programs, prompts, and walkthroughs on your partner experience site. They collaborate with Enablement admins and in-app guidance managers for partners to identify content and activities that contribute to partner success.

This role isn’t required to build Partner Enablement programs or in-app guidance in supported Experience Cloud sites, but you can give them permissions as needed.

## Salesforce Admin

This role can access Setup and manage Salesforce data, including these tasks.

- Set up features and customize Salesforce
- Assign permissions for other roles
- Help define and implement object, field, and field value criteria for measures for outcomes and milestones

Permissions for Salesforce admins can vary depending on the task. To find the appropriate permissions needed, search Salesforce Help for the specific task.

## Salesforce Developer

This role can extend Salesforce functionality with custom code that implements company-specific business rules, logic, and workflows. They collaborate with Salesforce admins and other roles to help build custom functionality that supports Enablement programs.

This role isn’t required to build Enablement programs, but you can give them permissions as needed.

## Site Developer

For Partner Enablement programs, this role helps create, publish, and maintain Experience Cloud sites where partners are interacting with your brand. They use the Enablement components and pages in supported site templates to build experiences where partners can take programs, prompts, and walkthroughs.

To ensure that site developers can access Enablement data, assign the Manage Enablement Essentials permission set to these users.

## Enablement Admin

This role leads, implements, and maintains Enablement programs, including these tasks.

- Create, edit, delete, publish, and unpublish Enablement programs in Lightning Experience and Partner Enablement programs in supported Experience Cloud sites
- Make programs available to Enablement users, either by assigning programs directly or sharing programs so users can self-enroll
- View all prebuilt Enablement analytics
- Customize prebuilt Enablement reports and dashboards
- Create reports and dashboards using Enablement report types
- Optionally view and take the programs that they create and maintain
- View custom walkthroughs in Lightning Experience that your company creates for onboarding users

Assign these permissions to Enablement admins.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9989e225">Program Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9989e228">Default Permission Set</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Program Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9989e225 ">Enablement Lite</td>

            <td data-label="Default Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d9989e228 ">Manage Enablement Lite Essentials</td>

          </tr>
          <tr class="">
            <td data-label="Program Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9989e225 ">Enablement</td>

            <td data-label="Default Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d9989e228 ">
              <p>Enablement Admin permission set group, which includes these default permission sets.</p>
              <ul>
                <li>Manage Enablement Essentials</li>
                <li>Use Custom Walkthroughs</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Program Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9989e225 ">Partner Enablement</td>

            <td data-label="Default Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d9989e228 ">Manage Enablement Essentials</td>

          </tr>
        </tbody>
      </table>

## Content Creator or Manager

This role adds and maintains links, videos, and rich text lessons for exercises in Enablement programs. In many cases, the same person fulfills both the Enablement admin and content manager roles.

Assign the Content Manager contributor role in the Enablement workspace of the Digital Experiences app. This contributor role applies to all program types.

## Enablement Resources Manager

This role adds and maintains resources related to Enablement other than content that Enablement users directly consume as part of programs, such as these items.

- Surveys sent to peers and managers for gathering feedback on user performance
- Prompts and walkthroughs in Lightning Experience that guide users through Salesforce features outside of programs

This role isn’t required to build Enablement programs in Salesforce. But, if you want to use assessment surveys in programs or create in-app guidance alongside your programs, assign these permissions to Enablement resource managers.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9989e315">Program Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9989e318">Default Permission Set</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Program Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9989e315 ">Enablement Lite</td>

            <td data-label="Default Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d9989e318 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Program Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9989e315 ">Enablement</td>

            <td data-label="Default Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d9989e318 ">
              <p>Enablement Resources Manager permission set group, which includes these default
                permission sets.</p>
              <ul>
                <li>Manage Assessment Surveys</li>
                <li>Manage In-App Guidance</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Program Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9989e315 ">Partner Enablement</td>

            <td data-label="Default Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d9989e318 ">None</td>

          </tr>
        </tbody>
      </table>

## In-App Guidance Manager for Partners

As part of your Partner Enablement strategy, this role adds and maintains prompts and walkthroughs for partner users in supported Experience Cloud sites, outside of programs.

Assign the Manage In-App Guidance for Partners permission set to these users.

## Sales Leader

This role can create, edit, delete, and run Enablement reports and dashboards in personal folders. They can view prebuilt reports and dashboards for full Enablement programs and track progress for all users, including users outside their role hierarchy. This role can also view dashboards owned by people under them in the role hierarchy.

Assign the Manage Enablement Analytics permission to these users.

## Enablement User

This role takes published programs that you assign to them or share with them so they can self-enroll. For Enablement programs in Lightning Experience, these users are typically sales reps who take programs in the Guidance Center. For Partner Enablement programs, these users are partners who can take programs, prompts, and walkthroughs on your partner experience site.

Assign these permissions to Enablement users.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9989e409">Program Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9989e412">Default Permission set</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Program Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9989e409 ">Enablement Lite</td>

            <td data-label="Default Permission set" class="slds-cell-wrap" style="vertical-align:top;" headers="d9989e412 ">Use Enablement Lite Programs</td>

          </tr>
          <tr class="">
            <td data-label="Program Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9989e409 ">Enablement</td>

            <td data-label="Default Permission set" class="slds-cell-wrap" style="vertical-align:top;" headers="d9989e412 ">
              <p>Enablement User permission set group, which includes these default permission sets.</p>
              <ul>
                <li>Use Enablement Programs</li>
                <li>Use Custom Walkthroughs</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Program Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d9989e409 ">Partner Enablement</td>

            <td data-label="Default Permission set" class="slds-cell-wrap" style="vertical-align:top;" headers="d9989e412 ">
              <p>Partner Enablement User permission set group, which includes these default
                permission sets.</p>
              <ul>
                <li>Use Partner Enablement Programs</li>
                <li>Use In-App Guidance for Partners</li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Enablement Permission Set Groups, Permission Sets, and Permissions](https://help.salesforce.com/s/articleView?id=sales.enablement_permissions.htm&release=264.0.0&type=5 "Enablement includes default permission set groups based on team member roles. The permission set groups include default permission sets based on tasks that people in those roles complete. The permission sets include individual user permissions and object permissions.")
- [Assign Permissions to Your Enablement Team](https://help.salesforce.com/s/articleView?id=sales.enablement_setup_assign_perms.htm&release=264.0.0&type=5 "Assign permissions to Enablement team members and users for managing programs, managing content, and taking programs. Give access to Enablement admins to access objects and fields when creating measures. Some options and settings are different depending on whether you’re working with Enablement Lite, full Enablement, or Partner Enablement programs.")
- [Assign a Contributor Role in the Enablement Workspace](https://help.salesforce.com/s/articleView?id=sales.enablement_content_contributor.htm&release=264.0.0&type=5 "To manage content for exercises in Enablement programs, assign the Content Manager contributor role in the Enablement workspace in the Digital Experiences app.")
- [Managing Partner Enablement Programs](https://help.salesforce.com/s/articleView?id=sales.enablement_partner.htm&release=264.0.0&type=5 "Show Partner Enablement programs to partner users in supported Experience Cloud sites as part of your Partner Relationship Management (PRM) strategy. Partner Enablement programs are also called Partner Tracks. Work with your site developer to build partner experiences that show Enablement programs, outcomes, milestones, and exercises in site pages where partners interact with your brand.")
- [Permissions for Creating and Accessing In-App Guidance](https://help.salesforce.com/s/articleView?id=sales.customhelp_lex_wt_license.htm&language=en_US)
- [Partner Relationship Management Roles and Responsibilities](https://help.salesforce.com/s/articleView?id=slack.salesforce_prm_roles_responsibilities.htm&language=en_US)
- [_Salesforce Developers_: Sales Programs and Partner Tracks with Enablement Developer Guide](https://developer.salesforce.com/docs/sales/enablement/overview)