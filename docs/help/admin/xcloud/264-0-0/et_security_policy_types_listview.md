---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a2ca1dcd0d630d5fbad88067587cfddc329c048c112071fc1288cde4643dc52
title: ListViewEvent Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/et_security_policy_types_listview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.et_security_policy_types_listview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b83b16c983fd3715f87a658b40cde8fc9e3fafe6af10269a5b210b77766b2a30
description: List View event policies monitor when data is viewed or downloaded from your list views using Salesforce Classic, Lightning Experience, or the API.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# ListViewEvent Policies

List View event policies monitor when data is viewed or downloaded from your list views using Salesforce Classic, Lightning Experience, or the API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning
            Experience.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions</p>
            <p style="margin-bottom:0;">Requires Salesforce Shield or Salesforce Event Monitoring add-on
              subscriptions.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Policy at a Glance

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d152542e73">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d152542e76">Conditions Available in Condition Builder</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d152542e79">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" id="et_security_policy_types_listview__listview-eventtype" style="vertical-align:top;" headers="d152542e73 ">ListViewEvent</td>

            <td data-label="Conditions Available in Condition Builder" class="slds-cell-wrap" id="et_security_policy_types_listview__listview-conditions" style="vertical-align:top;" headers="d152542e76 ">Application Name, Developer Name, Event Source, List
              View ID, Name, Name of Columns, Number of Columns, Order By, Owner ID, Queried
              Entities, Rows Processed, Scope, Session Level, Source IP, User ID, Username</td>

            <td data-label="Actions" class="slds-cell-wrap" id="et_security_policy_types_listview__listview-actions" style="vertical-align:top;" headers="d152542e79 ">
              <p>Block, Notifications, Multi-Factor Authentication (for UI
                logins)</p>
              <p style="margin-bottom:0;">Multi-factor authentication isn’t supported for list views in Lightning
                pages, so the action is upgraded to Block.</p>
            </td>

          </tr>
        </tbody>
      </table>

## What You Can Do With It

Create a policy that can block a user who tries to access a list view of sensitive patent data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note The values captured by transaction security policies are unique API names that can be retrieved by performing REST API Describe calls on the object. When creating a ListViewEvent policy, make sure that the values you want the conditions to check for are unique API names and not display labels. For example, a “Name of Column” condition checks for values that match the metadata information retrieved from a Describe call on the report, not the column headers displayed on the report. Refer to the [REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_listviewdescribe.htm) for more information.