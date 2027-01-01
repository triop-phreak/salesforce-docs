---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6fbc3fe84f0a10c117a3da34766f866d3ba0631b6eb9efcb7283d1ff260ce67
title: Assign Service Territories to Service Resources in Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_assign_service_territories.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_assign_service_territories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 064c89bc1a5f53e95bd231d816775f63bdccef5798d5e2da889d155c90870420
description: Assign service territories to service resources to ensure that appointment attendees are associated with all the locations where they’re available.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Assign Service Territories to Service Resources in Salesforce Scheduler

Assign service territories to service resources to ensure that appointment attendees are associated with all the locations where they’re available.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26867e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26867e69 ">To assign service territories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26867e69 ">Read and Wrire on the service territory record</td>

          </tr>
        </tbody>
      </table>

1. On the service resource record page, click **Assign Service Territories**.
2. Click the plus icon to select one or more service territories.
3. Click **Next**.
4. For each of the service territories you selected, select a territory type. The default is primary.
    
    The primary territory is typically the territory where a service resource works most often—for instance, near their home branch. Secondary territories are territories where service resources can be assigned to appointments if needed. A service resource can have only one primary service territory, but can have multiple secondary service territories.
5. Optionally, set start and end dates for any or all of the specified service territories.
6. Click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)
    
    Note To view all the service territories that a service resource is a member of, see the Service Territories related list on the service resource record page.