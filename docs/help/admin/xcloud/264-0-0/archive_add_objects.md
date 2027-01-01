---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33c6cdcbb847060a2a89f16d52acdc122ee44bd845282f62d1c2af4dd259ca5b
title: Add Objects to a Legacy Salesforce Archive Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/archive_add_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.archive_add_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0da491b132f19d843a37661463d0ef8b98d500fb7fed3462282e308cdeaae7b
description: To specify the records and files that you want to archive, add an object to your Legacy Salesforce Archive policy. While configuring the object, you determine which records to process, how to handle related files and attachments, and which related objects to archive in addition to the primary object.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Add Objects to a Legacy Salesforce Archive Policy

To specify the records and files that you want to archive, add an object to your Legacy Salesforce Archive policy. While configuring the object, you determine which records to process, how to handle related files and attachments, and which related objects to archive in addition to the primary object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires the Salesforce Archive license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85519e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85519e46 ">To create, edit, and schedule Archive Policies:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85519e46 ">Manage Archive Policies</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Legacy Salesforce Archive. Read about the Archive managed package in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

To configure an object, complete these tasks.

- **[Identify Object Records that You Want to Archive](https://help.salesforce.com/s/articleView?id=xcloud.archive_object_filter.htm&release=264.0.0&type=5)**  
    Select an object and apply filter conditions. You can archive records that meet any condition, all conditions, or a custom set of conditions in Legacy Salesforce Archive.
- **[Configure Files and Attachments for Archived Records in Legacy Salesforce Archive](https://help.salesforce.com/s/articleView?id=xcloud.archive_files_attachments.htm&release=264.0.0&type=5)**  
    Select what happens to files and attachments when their associated records become archived in Legacy Salesforce Archive.
- **[Archive Related Objects in Legacy Salesforce Archive](https://help.salesforce.com/s/articleView?id=xcloud.archive_related_objects.htm&release=264.0.0&type=5)**  
    Select any related objects in Legacy Salesforce Archive that you want to archive in addition to the primary object.