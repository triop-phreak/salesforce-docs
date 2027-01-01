---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6a3e437dde4fdef135c17434e5580746b3e1fffd8a189afcf98f36050b0861f
title: Set Up and Manage the Case Timeline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cases_set_up_and_manage_the_case_timeline.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cases_set_up_and_manage_the_case_timeline.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3cd2e2d8b23e20ceeff0908929d2b3b3d277821b5f75fe65b00c7175db42dc60
description: The Case Timeline is a new, intelligent component that replaces the existing fragmented feeds and related lists with a single, unified, and curated view of all case-related events. It provides reps with instant context by intelligently organizing customer conversations, internal collaboration, and critical case lifecycle milestones.
products:
  - Service Cloud
release: "264"
---
# Set Up and Manage the Case Timeline

The Case Timeline is a new, intelligent component that replaces the existing fragmented feeds and related lists with a single, unified, and curated view of all case-related events. It provides reps with instant context by intelligently organizing customer conversations, internal collaboration, and critical case lifecycle milestones.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86730e55">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86730e55 ">To set up cases for Lightning Experience:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86730e55 ">
            <p>Manage Cases</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Customize Application</p>
          </td>

        </tr>
      </tbody>
    </table>

To learn more about the Timeline feature, see [Timeline](https://help.salesforce.com/s/articleView?id=ind.timeline.htm&type=5&language=en_US).

## Turn on Case Timeline

1) In Setup, search and select **Timeline**. In the Timeline window, toggle the Timeline Configuration to **Enabled**.

2) In Setup, in the Quick Find Box, search for Support Settings and select **Support Settings**. In the Support Settings window, select **Case Timeline**.

![Enabling the Timeline configuration.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/cases/cases_timeline_setup.png)

![Enabling Case Timeline in Support Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/cases/case_timeline_in_support_settings.png)

Timeline templates help you create case timelines with minimal setup. When you turn on Timeline, three standard templates are available to help you get started.

![Timeline templates](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/cases/case_timeline_templates.png)

- **Case Conversation Template**: Use this template to filter out the case related updates from all the conversations related to the case. It is pre-configured with events important for conversations, such as: Email Message, Case Comment, Content Document Link, Swarm, and Voice Call.
- **Case Default Template**: This template gives you context into the history of the case. It is pre-configured with events important for case history, such as: Case History, Case Milestone, Case Team Member, Case Comment, and Case (EntitlementId).
- **Case Operations Template**: Use this template to view all the critical highlights of the case such as case history and milestones. It includes pre-configured events that show completed milestones, such as: Case Milestone, Task, Topic Assignment, Survey Subject, and Case Article.

## Preview a Timeline

Preview each Timeline on a case you are working on to decide which layout is the most appropriate for your needs. The Timeline templates can be customized.

- In the **Timeline** window, click the dropdown button next to a Template and select **View**.
- Click **Preview Timeline**.
- Search for the specific case in the **View Timeline On** search bar.
- Once you know which Timeline you want to use, click the dropdown button next to that Template and select **Activate**.

## Add the Case Timeline component to the Case Page Layout

To be able to see Case Timeline in the case feed, add the Case Timeline component to the Case Page Layout.

- In Setup, in the **Object Manager**, search for Case and select **Case**.
- In the Case window, select **Case Page Layout**.
- In the Case Layout panel, select **Mobile and Lightning Actions**. Drag the **Timeline** button from the Mobile and Lightning Actions to the Salesforce Mobile and Lightning Experience Actions. Click **Save** in the Case Layout panel.