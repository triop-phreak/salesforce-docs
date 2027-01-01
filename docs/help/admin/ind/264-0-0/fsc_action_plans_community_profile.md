---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc1682a94660ae7e8c57f740776d82782b2fc063afc883a12dac9f3828dd8a54
title: Create a Community User Profile for Action Plan Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_action_plans_community_profile.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_community_profile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48f9b61cb1a76c5fe0c1b77ab225b669de14b82308155ca2ce8f1800b842c839
description: Create a customer or partner community profile with necessary object permissions to give site users access to action plans and action plan templates.
products:
  - Manufacturing
release: "264"
---
# Create a Community User Profile for Action Plan Access

Create a customer or partner community profile with necessary object permissions to give site users access to action plans and action plan templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Government Cloud with Lightning Scheduler, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=action_plans_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2056e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2056e66 ">To create profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2056e66 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_plans-264-0-0-production-enus/e68a87d6-2132-4c75-88b6-1804ce989254/images/icon_note.png)

Note Salesforce offers two ways to work with profiles: the enhanced profile user interface and the original profile user interface. You can switch between the two in Setup. Search for and select **User Management Settings**, and then turn on or turn off Enhanced Profile User Interface. These instructions are for the enhanced profile user interface.

1. From Setup, in the Quick Find box, enter Profiles, then select **Profiles**.
2. On the Profiles page, next to a customer or partner community profile, click **Clone**.
    
    Your Experience Cloud license determines which community profiles are available in your org.
3. Enter a name for the cloned profile and save it.
4. In the object settings for the profile, assign the appropriate level of Create-Read-Update-Delete (CRUD) access for Action Plans, Action Plan Templates, and Document Checklist Items.
5. Save your changes.

To check if your site requires additional object or system permissions on the community user profile, check your cloud's documentation, and edit the profile as necessary. For instructions on editing the profile, see [Profiles](https://help.salesforce.com/s/articleView?id=platform.admin_userprofiles.htm&type=5&language=en_US). For instructions on assigning the profile, see [Add Members to Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.networks_customize_members.htm&type=5&language=en_US) or see your cloud's documentation for instructions on how to enable customer or partner users on your site.