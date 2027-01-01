---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b4a052b6fcccb4d7cbb6de3361b9b0e93de1b5d24174c80e67e76f298b9a239
title: Run the MobilePush Detail Extract Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_run_the_mobilepush_detail_extract_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_run_the_mobilepush_detail_extract_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfe10f9ba3f8c59029eb47b67ef37fc7bd949c788f3eba3ade81fe1e57bf6c15
description: Use the MobilePush Detail Extract report to extract large amounts of data. The extract report counts only unique opens. The data extract places a ZIP file with the analytics information on an FTP site that you choose.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Run the MobilePush Detail Extract Report

Use the MobilePush Detail Extract report to extract large amounts of data. The extract report counts only unique opens. The data extract places a ZIP file with the analytics information on an FTP site that you choose.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)

Note If you don’t see the MobilePush Detail Extract Report type, contact your account representative.

1. Under Journey Builder, select **Automation Studio**.
2. On the Activities screen, click **Create Activity**.
3. Select **Data Extract**.
4. Enter the name and file naming pattern. The name is case-sensitive.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)
    
    Note The file must be ZIP format with the suffix .zip
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_tip.png)
    
    Tip The system assigns an external key if you leave that field blank.
5. Select the **MobilePush Detail Extract Report** type.
6. Select the date range for the data.
7. Enter the name of the app, the name of the campaign, the name of the message, and the name of the platform, which is iPhone OS or Android OS. You can also leave these fields blank.
8. Review and finish the extract.
9. On the Activities screen, find the extract under Data Extract.
10. Click ![the down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/mc_mobile_studio/images/mc_mp_down-arrow-icon.png) next to the extract and select **Run Once**.
11. Use the File Transfer activity to move the output file to the location you choose.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_tip.png)
    
    Tip You can use Automation Studio to automate the creation and transfer processes for this data extract.

#### See Also

- [How to Use the File Transfer Activity in Automation Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_as_using_the_file_transfer_activity.htm&language=en_US)