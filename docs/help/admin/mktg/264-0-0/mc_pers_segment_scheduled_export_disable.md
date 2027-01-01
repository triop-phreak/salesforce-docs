---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea4eac0e6fea7987c2eb4b06f45eff0fdc4c7e8b08133daf08aa2f571af54c68
title: Disable a Scheduled Segment Export
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_segment_scheduled_export_disable.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_segment_scheduled_export_disable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b31a92fe6b01624664af4b2d0e13c4443b0af339a4f59e3257fe84ae3481f404
description: Stop a scheduled segment export. The Segment File Exporter saves your configuration so it's easy to enable the sync again.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Disable a Scheduled Segment Export

Stop a scheduled segment export. The Segment File Exporter saves your configuration so it's easy to enable the sync again.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d97345e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97345e38 ">To export a segment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97345e38 ">A role with Segments Create/Edit and Bulk Event Export permissions</td>

          </tr>
        </tbody>
      </table>

1. From the main navigation, select **User Segments** | **User Segments**.
2. Double-click the segment.
3. Click the **Setup** tab.
4. Select **Sync to Other Systems** | **SegmentFileExporter**.
5. In the **Segment Sync Setup** dialog that appears:
    1. Select **Disable** to stop the nightly sync of the segment.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
        
        Note If you click **Delete Sync**, the Segment File Exporter removes the sync configuration and all synchronization ceases. To enable it again, you must reconfigure the sync.
    2. Click **Save**.
6. Click **Save** to save any segment changes.