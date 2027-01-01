---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee157ed47f2f89a8492d1e68e16f9399a8bdb0845f65a8b3187383b16e383a14
title: Add Related Lists to Your Lightning Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_ek_add_related_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_ek_add_related_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b525a74acf3167ca2b6552206f3e8799d80aed3a414b4dc085d32d5e7916d7b9
description: You can add the Enterprise Knowledge Articles related list to show external harmonized content from Data 360 attached to records and the Standard Knowledge Articles related list (formerly Articles related list) to show native Salesforce knowledge articles attached to records.
products:
  - Service Cloud
release: "264"
---
# Add Related Lists to Your Lightning Record Page

You can add the Enterprise Knowledge Articles related list to show external harmonized content from Data 360 attached to records and the Standard Knowledge Articles related list (formerly Articles related list) to show native Salesforce knowledge articles attached to records.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note The 'Articles' related list has been renamed to 'Salesforce Standard Articles,' only for Enterprise Knowledge to distinguish between native Salesforce content and external harmonized content from Data 360. Users not using Enterprise Knowledge will continue to see the 'Articles' related list.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d190987e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d190987e63 ">To set up and manage Enterprise Knowledge:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d190987e63 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d190987e63 ">To view and search knowledge articles</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d190987e63 ">Knowledge object - Read permission</td>

          </tr>
        </tbody>
      </table>

Before you add the related lists to your Lightning Record page, make sure that you have setup Enterprise Knowledge. Learn more in [Get Started with Enterprise Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_ek_about.htm&release=264.0.0&type=5 "Use Salesforce Enterprise Knowledge, powered by Data 360, to unify all your organizational knowledge and modernize your knowledge experience. With Enterprise Knowledge, you can integrate native Salesforce knowledge with external knowledge ingested through Data 360 to create a comprehensive knowledge base. Enterprise Knowledge enhances the Service Cloud knowledge management capabilities, providing a streamlined experience for users to find, ground, and engage with knowledge.").

1. From Setup, go to the Object Manager tab.
2. In the Quick Find box, enter Case, and then click **Case**.
3. Click **Case Page Layouts** and then open Case Layout.
4. In the Case Layout section, click **Related Lists**.
5. Then, drag the **Enterprise Knowledge Articles** related lists and **Standard Knowledge Articles** to the Related Lists section on the page.
6. Save your changes.