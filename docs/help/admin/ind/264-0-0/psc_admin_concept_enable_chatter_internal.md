---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 409fc80530773665abd64f1e67a6f1ba69f38f2f350094e0fa88f1f0c09a1ffa
title: Turn on Chatter Feed Tracking in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_admin_concept_enable_chatter_internal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_enable_chatter_internal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 84c845f8feada742ef3b2bfe532be9c44933a51fa78f7afe59ea953f7e478539
description: Enable Chatter feed tracking so that users and constituents can collaborate and stay informed about applications, pending tasks, and workflow processes.
products:
  - Public Sector
release: "264"
---
# Turn on Chatter Feed Tracking in Public Sector

Enable Chatter feed tracking so that users and constituents can collaborate and stay informed about applications, pending tasks, and workflow processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d121264e61">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121264e61 ">To view the feed tracking Setup page:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121264e61 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d121264e61 ">To customize fields tracked in feeds:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d121264e61 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

With Chatter feed tracking, users can follow updates to records in a feed on the record page. For example, enable feed tracking on the Business License Application, Individual Application, and Regulatory Code Violation objects so that application reviewers can easily see updates to license and permit applications and to violations that are found during inspections. Constituents can use the Chatter feed on your public portal to seek more information from a reviewer or a compliance officer.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note By default, Chatter feed tracking is enabled for the Case Owner and Priority fields on Cases, another object whose records are helpful for Public Sector users to follow. If desired, customize which Cases fields are tracked.

1. From Setup, in the Quick Find box, enter Feed Tracking and then select **Feed Tracking**.
2. In the list of objects, select **Business License Application**.
3. Select **Enable Feed Tracking**.
4. Select up to 20 fields to track.
5. Save your changes.
6. Repeat for Individual Application, Regulatory Code Violation, and any other objects that meet your needs.

#### See Also

- [Salesforce Chatter](https://help.salesforce.com/s/articleView?id=experience.collab_setting_up.htm&type=5&language=en_US)
- [Chatter in Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=experience.networks_chatter.htm&type=5&language=en_US)