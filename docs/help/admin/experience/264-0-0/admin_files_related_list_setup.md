---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86d4774b092743f3a9d2e36cc6745b62d1eb930441494216599f0e85c2138648
title: Add the Files Related List to Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/admin_files_related_list_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.admin_files_related_list_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14a52fe21ca1f817acd21d9f115be990076ffc3841ab2066030956c7390c56f5
description: Customize page layouts to include the Files related list. With the Files related list, users can add files to a record and see a list of files associated with the record.
products:
  - Experiences
release: "264"
---
# Add the Files Related List to Page Layouts

Customize page layouts to include the Files related list. With the Files related list, users can add files to a record and see a list of files associated with the record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Use files instead of attachments to make the files available outside of the context of the individual record. The file owner or admin still decides sharing settings for the file.

1. From Setup, at the top of the page, select **Object Manager** and select the object you want to add the Files related list to (such as Opportunity).
2. Click **Page Layouts**.
3. Click the page layout you want to customize.
4. In the list of available items in the left pane, click **Related Lists**.
5. Drag **Files** to the Related Lists section and click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note Users can't drag files to add them to a record when the related list type is **Basic List**. To change the related list type, edit the related list component in the Lightning App Builder.