---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9f92cab8e52b4c314349633346197f4bac086aaefc1b7a755a67cca037c8f16
title: Configure Record Types for Knowledge Articles in the Contact Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_contact_center_configure_record_types_for_knowledge_articles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_contact_center_configure_record_types_for_knowledge_articles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b18e9617fb3e8d41a777b60775fa02b2b48e4ff17833f2960f2375059767f1e
description: Knowledge articles help contact center agents answer frequently asked questions (FAQs). To create articles and how-tos, configure a Knowledge record type for how-to topics and add fields as needed.
products:
  - Health
release: "264"
---
# Configure Record Types for Knowledge Articles in the Contact Center

Knowledge articles help contact center agents answer frequently asked questions (FAQs). To create articles and how-tos, configure a Knowledge record type for how-to topics and add fields as needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d85704e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85704e66 ">To use the Contact Center for Health Cloud </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d85704e66 ">Contact Center for Health Cloud permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note You must have the Salesforce Knowledge feature license and Knowledge LSF Permission Set in your org.

1. From the object management settings for Knowledge, go to Record Types.
2. Click **New**.
3. For Existing Record Type, leave the default value, –Master–.
4. Enter a name for Record Type Label. For example, enter How-To. The API name is auto-populated.
5. Add a description and select **Active**.
6. Select **Make Available** for profiles of users who create How-To knowledge articles.
7. Click **Next**.
8. Select **Apply one layout to all profiles**, and then select **Knowledge Layout** next to the field.
9. Save your changes.

#### See Also

- [Create Knowledge Articles in the Contact Center](https://help.salesforce.com/s/articleView?id=ind.contact_center_knowledge_articles.htm&type=5&language=en_US)