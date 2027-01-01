---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd23602a41defc6ccd1845d1cb780e4bd0d0f59cf1a28aee623944d8a77c7157
title: Quick and Custom Action Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_quick_action_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0092f7362a8942ac48ef473b9abaf665c45067022cb196c73b74800ae460ba38
description: Quick Actions and Custom Actions are shortcuts that provide fast access to key features in the Life Sciences Cloud mobile app. These actions are available directly from record pages, the home page, and custom components.
products:
  - Life Sciences
release: "264"
---
# Quick and Custom Action Management

Quick Actions and Custom Actions are shortcuts that provide fast access to key features in the Life Sciences Cloud mobile app. These actions are available directly from record pages, the home page, and custom components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Life Sciences Cloud supports three types of actions: Standard Actions, Quick Actions, and Custom Actions. Configure Quick Actions and Custom Actions in the Admin Console for areas without page layouts, such as the Home page, Calendar, and Search.

## Action Types

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:22.22222222222222%">
          <col style="width:44.44444444444444%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d165464e74">Action Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d165464e77">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d165464e80">Configuration Source</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Action Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d165464e74 ">Standard Actions</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165464e77 ">
              <p>Actions that Life Sciences Cloud ships as part of its package, such as New
                Visit, Email, Inquiry, and Survey, and the Salesforce platform Delete action. On
                the desktop site, they appear in the top-right of the record page. On the mobile
                app, they appear in the floating action wheel.</p>
              <p style="margin-bottom:0;">Delete is the only Salesforce
                platform standard action that the mobile app shows in the record-page actions
                menu. Other platform standard actions, such as Accept, Change Owner, and Close
                Case, don't appear even when you add them to the page layout or Lightning record
                page and include them in the metadata cache.</p>
            </td>

            <td data-label="Configuration Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d165464e80 ">Salesforce page layouts or Lightning Record Pages</td>

          </tr>
          <tr class="">
            <td data-label="Action Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d165464e74 ">Quick Actions</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165464e77 ">Actions designed for areas without standard layouts, such as the Home page,
              Calendar, and Search.</td>

            <td data-label="Configuration Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d165464e80 ">Admin Console</td>

          </tr>
          <tr class="">
            <td data-label="Action Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d165464e74 ">Custom Actions</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d165464e77 ">Actions used for internal or external URLs, external apps, such as Slack or
              Safari, Utterances, or GoTo Visit deep links.</td>

            <td data-label="Configuration Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d165464e80 ">Admin Console</td>

          </tr>
        </tbody>
      </table>

## Location-Specific Action Behavior

The actions available depend on where they are in the Life Sciences Cloud mobile app.

**Account Search and Advanced Search Pages**

Account Search uses Quick Actions where the location is Search.

The app filters actions by:

- Profile name and permission sets. These filters apply in all contexts. If both are empty, the action doesn't appear.
- Record type. This filter applies only when a single account context is available. In the Bulk Select flow, the app doesn't apply record type filtering.

**Home Page**

Home page actions use Quick Actions where the location is `HomePage`, and Custom Actions where the entity type is `HomePage`.

To make the action appear, select a profile or permission set. If both are empty, the action doesn't appear.

Supported home page actions:

- New Visit
- Inquiry
- Share Content
- Email
- Create Medical Insight
- Custom Actions (URL, App, Utterance)

**Record Pages**

Record page actions use the Account Record Type Layout Actions and Custom Actions. Record pages don't load Quick Actions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Delete is the only Salesforce platform standard action in the record-page actions menu. Other platform standard actions, such as Accept, Change Owner, and Close Case, don't appear even when they're on the page layout, the Lightning record page, and the metadata cache.

**Visit Engagement Page**

Visit Engagement shows the actions configured on the Account object. Visit Engagement doesn't show quick actions, except the Report Compliance Activity action.

Supported primary visit actions:

- Create Medical Insight
- Custom Actions (URL, App, Utterance)
- Email
- Inquiry
- Last Visit
- Next Best Customer
- Report Compliance Activity
- Schedule Next Visit
- Survey

Visit Attendee Actions support all primary visit actions except Schedule Next Visit.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Child visits don't show the floating action wheel.