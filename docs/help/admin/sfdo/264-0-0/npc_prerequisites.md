---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d0f9eeeaba404c8be7ce4282570f4f2a0490d4fedbdfb8014f7f7e66e0ad20e
title: Complete Nonprofit Cloud Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npc_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npc_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee6856cbd6e7ce05764b46c0b8f64ed0eb02c344ae853a2f20d8c64bde058d19
description: Before you turn on and set up Nonprofit Cloud features, configure the basics for Nonprofit Cloud such as Person Accounts, Data Pipelines, Actionable Segmentation, Interaction Summaries, Interest Tags, Record Alerts, and Timeline.
products:
  - Nonprofit
release: "264"
---
# Complete Nonprofit Cloud Prerequisites

Before you turn on and set up Nonprofit Cloud features, configure the basics for Nonprofit Cloud such as Person Accounts, Data Pipelines, Actionable Segmentation, Interaction Summaries, Interest Tags, Record Alerts, and Timeline.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21387e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21387e71 ">To set up Nonprofit Cloud features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21387e71 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. [Enable Person Accounts and set up Group Memberships](https://help.salesforce.com/s/articleView?id=ind.group_membership_set_up.htm&type=5&language=en_US).
    
    Nonprofit Cloud uses Person Accounts to represent individuals, Business Accounts to represent households and other groups, and Group Membership objects to connect individuals and organizations to each other.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_important.png)
    
    Important Grantmaking customers who make the vast majority of their grants to organizations rather than individuals are likely to find the Contact + Business Account model more appropriate than Person Accounts. Person Accounts aren't required for Grantmaking. However, they are strongly recommended for customers using other areas of Nonprofit Cloud, like Fundraising or Program Management. Grantmakers who aren't leveraging these other feature areas and only make grants to organizations will likely benefit from leaving Person Accounts off.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_note.png)
    
    Note Person accounts were not built to work with Nonprofit Success Pack and therefore, are not supported for use with NPSP. If Person Accounts are not already enabled in your org, don't enable them. Once you turn on Person Accounts in your organization, you can't turn the feature off. See NPSP and Person Accounts in [NPSP FAQ](https://help.salesforce.com/s/articleView?id=sfdo.npsp_faq.htm&language=en_US).
2. [Set up Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.dpe_setup.htm&language=en_US).
    
    Summarize data about donors, volunteers, your fundraising efforts, and programs. Actionable Segmentation, which relies on Data Processing Engine, gives you a way to segment your constituents based on this summarized data.
3. [Enable Actionable Segmentation](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_setup.htm&type=5&language=en_US).
    
    Actionable Segmentation, which relies on Data Processing Engine, gives you a way to segment your constituents based on this summarized data.
4. [Enable Interaction Summaries](https://help.salesforce.com/s/articleView?id=ind.fsc_enable_config_interaction_summaries.htm&type=5&language=en_US).
    
    Use Interaction Summaries to store permanent, detailed notes of interactions with donors, program participants, and other stakeholders.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_cloud-264-0-0-production-enus/f6ac6f47-7e7a-4fd8-9d62-19b7ed49ee1d/images/icon_important.png)
    
    Important When you turn on Interaction Summary, also turn on Role Hierarchy–Based Sharing for Interaction Summary, Role Hierarchy–Based Sharing for Interactions, and Enhanced Interaction Note Interface.
5. [Enable Interest Tags](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_topics_for_objects.htm&type=5&language=en_US).
    
    Track the attributes of volunteer initiatives, job positions, shifts, donors, program participants, and other stakeholders and match them with campaigns and other outreach efforts.
6. [Enable Record Alerts](https://help.salesforce.com/s/articleView?id=ind.record_alerts_set_up.htm&type=5&language=en_US).
    
    Get alerts to the changes in records so that you can take proactive action.
7. [Enable Timeline](https://help.salesforce.com/s/articleView?id=ind.timeline.htm&type=5&language=en_US).
    
    View a history of donor and stakeholder interactions with your organization.

See Also:

- [How Nonprofit Cloud Models Groups and Relationships](https://help.salesforce.com/s/articleView?id=ind.group_membership_how_nonprofit_cloud_models_groups_relationships.htm&type=5&language=en_US)
- [Stakeholder Management in Nonprofit Cloud](https://trailhead.salesforce.com/content/learn/modules/stakeholder-management-in-nonprofit-cloud)