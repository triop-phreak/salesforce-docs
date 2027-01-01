---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cacf7b901973c6f24e763a77f2a489c8352e858548a4f8d7ec55ce65bf98caf
title: Set Page Layouts for Ideas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/ideas_layouts.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.ideas_layouts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e9dbf4ef366eb29e94eb052a7cdaa7981b92b4d9bfc4b1893b8f371af95bb53
description: When you create a custom field for Ideas, you can add it to the Additional Information section that appears on the Post Idea and Idea Detail pages.
products:
  - Service Cloud
release: "264"
---
# Set Page Layouts for Ideas

When you create a custom field for Ideas, you can add it to the Additional Information section that appears on the Post Idea and Idea Detail pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.legacy_editions.htm&amp;language=en_US" target="_blank">View supported editions</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36392e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36392e54 ">To set the layout of a Ideas custom field: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36392e54 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

You can specify the order in which a custom field appears in the Additional Information section as well as remove a custom field from these pages without permanently deleting the field from the system. Although it’s possible to move standard fields onto the page layout, by default they already appear in the Idea Detail section at the top of the page and their order is not customizable. However, you can drag the Status field to the Additional Information section to have the status of an idea appear in the page layout.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_legacy-264-0-0-production-enus/6d05b399-e8e0-410b-81d5-54800b251f07/images/icon_note.png)

Note The label and layout of the Additional Information section can’t be customized.

1. From the object management settings for ideas, go to Page Layouts.
2. Click **Edit**.
3. Select a custom field from the box on the right and drag it to the Additional Information section. Custom fields appear in the order they are placed in the Additional Information section.
4. To display an idea's status to zone members, select the Status field and drag it to the Additional Information section.
5. To let users add files to ideas, select the Attachments field and drag it to the Additional Information section. Make sure you’ve set field-level security for your users.
6. Click **Save**.

#### See Also

- [Define Picklist Values for the Categories and Status Fields](https://help.salesforce.com/s/articleView?id=service.ideas_edit_picklist.htm&release=264.0.0&type=5 "For zone members to assign categories to an idea or view an idea's status, the Ideas administrator must define picklist values for the Categories and Status fields.")
- [Find Object Management Settings](https://help.salesforce.com/s/articleView?id=platform.extend_click_find_objectmgmt_parent.htm&type=5&language=en_US)