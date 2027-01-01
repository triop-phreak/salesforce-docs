---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55af02724a058f5fa7a21bae8366c768ce000d87e150267fb22a22193ba6182f
title: Tag Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/tag_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.tag_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cdd191ad90c29c8fbbb2831a6035bfbc11d40ee8b46f2549454fe0726bb6b28a
description: Use tags to group records from various objects by a common theme. Add tags in a search criteria to find information faster and more intuitively.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Tag Records

Use tags to group records from various objects by a common theme. Add tags in a search criteria to find information faster and more intuitively.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions except <strong>Database.com</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17289e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e60 ">To edit tags on a record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e60 ">Read on the record</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e60 ">To rename or delete public tags:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17289e60 ">Tag Manager</td>

          </tr>
        </tbody>
      </table>

1. In Salesforce Classic, Chatter must be enabled to access the Records tab of the topic detail page. On the top right corner of the record detail page, click **Add Tags** or **Edit Tags**.
2. In the Personal Tags or Public Tags text boxes, enter comma-separated lists of the tags that you want to associate with the record.
    
    Tags can only contain letters, numbers, spaces, dashes, and underscores, and must contain at least one letter or number. Enter up to 10 new tags that have already been defined when displayed as auto-complete suggestions. The list of suggestions changes to show only those tags that match the prefix you’ve entered.
    
    There are limits on the number of personal and public tags you can create and apply to records. If you exceed the number of tags, any new tags you add aren’t save. Go to the Tags page and delete infrequently used tags.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_example.png)

Example For example, you could tag contacts and leads you met at a conference with the phrase _User Conference 2011_. You can then search for the _User Conference 2011_ tag and click that tag in search results to retrieve those records.