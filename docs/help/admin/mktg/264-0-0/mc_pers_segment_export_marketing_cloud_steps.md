---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14f22d43edcda96fee8896b86bd2f0f027a565bc87156da56353914d8cd6f970
title: Export a Segment to Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_segment_export_marketing_cloud_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_export_marketing_cloud_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 201547beb783764b2fa9cc21640368ad5b4100b62a87c4002ee9c1332e7a13b8
description: Set up a nightly feed or a one-time export to synchronize Personalization segments with Marketing Cloud Engagement. For example, you can synchronize a segment to target a specific group with an email communication.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Export a Segment to Marketing Cloud Engagement

Set up a nightly feed or a one-time export to synchronize Personalization segments with Marketing Cloud Engagement. For example, you can synchronize a segment to target a specific group with an email communication.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21644e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21644e38 ">To export a segment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21644e38 ">A role with Segments Create/Edit and Bulk Event Export
              permissions</td>

          </tr>
        </tbody>
      </table>

1. Before you can export a segment, set up an SFTP account if you don’t have one. See [Create an SFTP Account](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_sftp_account_create.htm&release=264.0.0&type=5 "Send and receive data from an automated platform safely and securely using ETL Integration. After you create an SFTP account, add the credentials to your FTP client.").
    
    Before you begin, support must enable the Segment File Exporter gear for your dataset. Your Personalization contract defines the volume of records you can export. Refer to your contract or contact your account representative for more information.
    
    The Personalization system exports the segment as a CSV file named SegmentExport\_${segmentId}\_YYYY-MM-DD.csv.
2. From the main navigation, select **User Segments** | **User Segments**.
3. Double-click the segment you want to export.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note If you’re creating a segment, you must save it before you perform the next steps.
4. Click the **Setup** tab.
5. Select **Sync to Other Systems** | **SegmentFileExporter**.
6. In the **Segment Sync Setup** dialog that appears:
    1. Select **sfmcContactKey** and **emailAddress** from the **User Attributes** dropdown.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
        
        Note The Segment File Exporter automatically includes the User ID and Segment Membership attributes, and you can select up to 10 additional ones. The order that you add the user profile attributes determines their column order in the exported file. If you want to make adjustments, you can add or remove up to 10 attributes after the initial setup.
    2. You can enter a prefix into the **File Prefix** field that identifies the file with a meaningful name.
    3. To set up a nightly sync of the segment, select **Enable**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
        
        Note The sync runs at night in Eastern time (ET), but not at a specific time.
    4. Select **Run Export** | **Run Full Export**.
    5. Click **Save**.
7. Click **Save** to save any segment changes.

After the initial full export, the nightly job provides Personalization segment membership changes (delta) since the previous run.

- Users who have since joined the Personalization segment are added to the corresponding export with a value of `true` in the **segmentmembership** column.
- Users who have been removed from the Personalization segment are added to the corresponding export with a value of `false` in the **segmentmembership** column.