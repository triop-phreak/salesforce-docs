---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a739f515d36963e347ef6fcf704be735abbf7a06be8c970537800676662f689
title: Create a Legacy Salesforce Archive Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/archive_create_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.archive_create_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e847a953e8fa01a17ccc3ebec832b9c90a5ec77fd57dbc264dbb050f2ec5df61
description: Create and save a new Legacy Salesforce Archive policy. After your policy is created, you can target the records that you want to archive by adding objects.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Create a Legacy Salesforce Archive Policy

Create and save a new Legacy Salesforce Archive policy. After your policy is created, you can target the records that you want to archive by adding objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires the Salesforce Archive license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d149362e46">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d149362e46 ">To create, edit, and schedule Archive Policies:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d149362e46 ">Manage Archive Policies</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Legacy Salesforce Archive. Read about the Archive managed package in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

1. From the Archive home page, select **Archive Policies**, and then click **New**.
2. Give your policy a name and optional description, and then save it.

You're ready to add objects to your Archive Policy.

#### See Also

- [Add Objects to a Legacy Salesforce Archive Policy](https://help.salesforce.com/s/articleView?id=xcloud.archive_add_objects.htm&release=264.0.0&type=5 "To specify the records and files that you want to archive, add an object to your Legacy Salesforce Archive policy. While configuring the object, you determine which records to process, how to handle related files and attachments, and which related objects to archive in addition to the primary object.")