---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56f48ef89361f68fceb7b219c57f14c512ba232850a189ef1df170d97130e5f1
title: Add File Privacy on Records to Edit File Details Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_admin_files_priv_on_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_admin_files_priv_on_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea4e93bfe10c8374ecaefadb8f1181feb75b4b3e8008acef5a97d6dc41b3a8d7
description: Add the File Privacy on Records option to the Edit File Details layout to let file owners control the visibility of files attached to records.
products:
  - Experiences
release: "264"
---
# Add File Privacy on Records to Edit File Details Layout

Add the File Privacy on Records option to the Edit File Details layout to let file owners control the visibility of files attached to records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55341e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55341e77 ">To customize Content Version layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55341e77 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

If you don’t see the File Privacy on Records option, you can add it by customizing the Content Version page layout.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note In Salesforce Classic, the File Privacy on Records option also appears on the content detail page and in the content edit dialog. If a file is marked as private in Lightning Experience, it’s also private in Salesforce Classic. This feature is also available in Experience Cloud sites. Only admins and a file’s owner can change the value of File Privacy on Records.

1. From Setup, enter Object Manager in the Quick Find box, and click **Object Manager**.
2. In the Object Manager, click **Content Version**, then click **Page Layouts**.
3. Open the page layout that you use for the Edit File Details page.
4. In the layout palette, select **Fields**, drag **File Privacy on Records** to the Fields section under Content Detail Version, and click **Save**.
    
    ![File Privacy on Records under Description](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/help_collab_files_cont_ver_layout.png)
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_tip.png)
    
    Tip Though you can place the option anywhere in the Fields section, consider placing it after **Description**.

To see your result, from the Files tab, go to the Files page and edit a file’s details.![File Privacy on Records option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/help_collab_files_priv_on_records_2.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note When you click **Edit File Details from Related Lists**, the File Privacy on Records field isn't visible.