---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f04eddace89e510721bdf566a215609b088dd9960c32aea2c8a8c53d3f250fb7
title: Add the Events and Milestones Component to Asset, Account, and Contact Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_milestones_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_milestones_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c086cc9f11fd631bc32cabf0265cf89934b6c0bdd42c8a9467d60137bbee943
description: To display asset milestones, life events, or business milestones on the Asset, Contact, or Account record page, add the Events and Milestones component to the page. Configure the visibility of the component and hide the event and milestone types that you don’t want users to see. When you hide an event or milestone type, it doesn’t appear on the component until you add an event or milestone of that type.
products:
  - Manufacturing
release: "264"
---
# Add the Events and Milestones Component to Asset, Account, and Contact Record Pages

To display asset milestones, life events, or business milestones on the Asset, Contact, or Account record page, add the Events and Milestones component to the page. Configure the visibility of the component and hide the event and milestone types that you don’t want users to see. When you hide an event or milestone type, it doesn’t appear on the component until you add an event or milestone of that type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d92965e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92965e63 ">To customize Person Life Events, Business Milestones, and Asset Milestones:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92965e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. On an Account, Contact, or Asset record page, from Setup, select **Edit Page**.
2. Drag the Events and Milestones component to a section on the page.
3. Select the Events and Milestones component.
4. In the Properties pane, depending on the record page that you are on—person account, business account, contact, or asset, under Hide Event Types or Hide Milestone Types, click **Select**.
5. Select the event types or milestone types that you want to hide, and then click **OK**.
    
    When you hide an event or milestone type, the type doesn’t appear on the component until you add an event or milestone of that type.
6. Save your changes, and then activate the page layout.
7. Assign the component as org default, and then click **Next**.
8. Review the assignments, and then save your changes.