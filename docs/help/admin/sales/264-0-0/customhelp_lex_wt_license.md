---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13f4c8f6e8ff5d3bf6cb3d4be4fd61eb155a632b7d4887fed3df7d355f192d95
title: Permissions for Creating and Accessing In-App Guidance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/customhelp_lex_wt_license.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.customhelp_lex_wt_license.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7b0d58f314c7b91e70d2f1dca892ebc45309b2423888e64a064cbb9a9f5dfe4
description: A Salesforce admin assigns permissions to users who create in-app guidance in any environment, who access walkthroughs in Lightning Experience, and who access in-app guidance in Experience Cloud sites. No permissions are necessary for accessing prompts in Lightning Experience.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Permissions for Creating and Accessing In-App Guidance

A Salesforce admin assigns permissions to users who create in-app guidance in any environment, who access walkthroughs in Lightning Experience, and who access in-app guidance in Experience Cloud sites. No permissions are necessary for accessing prompts in Lightning Experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with a limited number of active walkthroughs in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Enablement, which is available in <strong>Developer</strong> Edition with a limited number of add-ons and with Sales, Service, or Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong> and <strong>Einstein 1 Sales Edition</strong>Editions for an additional cost</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">In-app guidance in Experience Cloud sites with Partner Enablement requires an Enablement add-on license and <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;language=en_US" target="_blank">supported PRM add-on license</a>.</td></tr></tbody></table>

## Permissions, Permission Sets, and Permission Set Licenses

These permissions are available and included in default permission sets.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3212e129">Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3212e132">User Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3212e135">Permission Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3212e138">Default Permission Set</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3212e141">Permission Set License</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d3212e129 ">Create prompts or walkthroughs in Lightning Experience</td>

            <td data-label="User Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e132 ">Salesforce admin</td>

            <td data-label="Permission Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e135 ">Modify All Data or Customize Application</td>

            <td data-label="Default Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e138 ">None</td>

            <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e141 ">None</td>

          </tr>
          <tr class="">
            <td data-label="User Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e132 ">Non-admin user</td>

            <td data-label="Permission Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e135 ">Design and Deliver In-App Guidance</td>

            <td data-label="Default Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e138 ">Manage In-App Guidance</td>

            <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e141 ">Enablement Resources</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e129 ">Take walkthroughs in Lightning Experience</td>

            <td data-label="User Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e132 ">Any user</td>

            <td data-label="Permission Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e135 ">Take Custom Walkthroughs</td>

            <td data-label="Default Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e138 ">Use Custom Walkthroughs</td>

            <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e141 ">Walkthroughs</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e129 ">Take prompts in Lightning Experience</td>

            <td data-label="User Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e132 ">Any user</td>

            <td data-label="Permission Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e135 ">None</td>

            <td data-label="Default Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e138 ">None</td>

            <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e141 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d3212e129 ">Create prompts or walkthroughs in Experience Cloud sites</td>

            <td data-label="User Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e132 ">Salesforce admin</td>

            <td data-label="Permission Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e135 ">Modify All Data or Customize Application</td>

            <td data-label="Default Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e138 ">None</td>

            <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e141 ">None</td>

          </tr>
          <tr class="">
            <td data-label="User Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e132 ">Non-admin user</td>

            <td data-label="Permission Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e135 ">Design and Deliver In-App Guidance for Partners</td>

            <td data-label="Default Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e138 ">Manage In-App Guidance for Partners</td>

            <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e141 ">Enablement Resources</td>

          </tr>
          <tr class="">
            <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e129 ">Take prompts and walkthroughs in Experience Cloud sites</td>

            <td data-label="User Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e132 ">Partner user</td>

            <td data-label="Permission Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e135 ">Take In-App Guidance for Partners</td>

            <td data-label="Default Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e138 ">Use In-App Guidance for Partners</td>

            <td data-label="Permission Set License" class="slds-cell-wrap" style="vertical-align:top;" headers="d3212e141 ">Walkthroughs</td>

          </tr>
        </tbody>
      </table>

Most of these permission sets are also included in Enablement permission set groups.

## Other Required Permissions for Creating In-App Guidance

The Manage In-App Guidance and Manage In-App Guidance for Partners permission sets also include these related system permissions.

- View All Profiles
- View Roles and Role Hierarchy
- View Setup and Configuration

In Lightning Experience, if in-app guidance is related to a specific object or app, you also need access to that item. Otherwise, some actions aren’t available in In-App Guidance Builder.

## Other Requirements for Experience Cloud Sites

Extra permissions are required for selecting a site from the Environment dropdown in In-App Guidance Builder.

 
| Your Permission or Access | Sites You Can Select |
| --- | --- |
| Create and Set Up Experiences | Inactive or active sites |
| Customize Application | Inactive or active sites |
| Member of the site | Active sites only |

If you don’t have one of these permissions, you can’t see the site in In-App Guidance Builder. If another user with these permissions created in-app guidance in a site and you try to edit the in-app guidance they created, you can’t see the site.

## Free Walkthroughs in Lightning Experience

In Lightning Experience, you can create and activate up to three free custom walkthroughs. To activate more than three custom walkthroughs at a time, purchase the Enablement add-on license and assign permissions.

To activate more than three custom walkthroughs at a time, purchase the Enablement add-on license and assign the Use Custom Walkthroughs permission set to selected users. However, after you purchase the license, only users with this permission set can view any custom walkthroughs. The three free custom walkthroughs are no longer available to all users. The In-App Guidance page in Setup shows the number of free custom walkthroughs that remain available.

In supported Experience Cloud sites, all walkthroughs require Enablement and PRM licenses.

#### See Also

- [Limitations for In-App Guidance in Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=sales.iag_site_limitations.htm&release=264.0.0&type=5 "If your company has purchased Enablement, purchased Enablement Partner Relationship Management (PRM), and created an Experience Cloud site built with Aura templates, you can create prompts and walkthroughs in a site. Some functionality that’s available for in-app guidance in Lightning Experience isn’t available for in-app guidance in Experience Cloud sites.")
- [Enablement Permission Set Groups, Permission Sets, and Permissions](https://help.salesforce.com/s/articleView?id=sales.enablement_permissions.htm&language=en_US)
- [Permission Set Licenses](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_overview.htm&language=en_US)
- [Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&language=en_US)