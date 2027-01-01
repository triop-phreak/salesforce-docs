---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbb7dc650c648f218713cb7c99792b84deae653b7a7dfcaceebbe8c12676476f
title: Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_reports.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_reports.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13098933c5fdbcbf8c1eb503462a3820e6a31792fd7eed1b8ccce1e0df2c1357
description: There are three MobilePush reports available through Reports in Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Reports

There are three MobilePush reports available through Reports in Marketing Cloud Engagement.

Navigate to Analytics Builder and select Reports to run them. Select MobilePush in the Report Catalog.

- Push Account Summary Report: Displays an account summary of MobilePush messages
- Push Message Detail Report: Includes detailed tracking information for all push messages sent from a MobilePush account. The tracking information includes message description and individual-level send status.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)
    
    Note The Push Message Detail Report doesn’t currently provide a system token value if a Geofence message is sent.
- Push Message Summary Report: Includes the content and overall tracking information for all push messages sent through a specific app

- **[Run the MobilePush Detail Extract Report](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_run_the_mobilepush_detail_extract_report.htm&release=264.0.0&type=5)**  
    Use the MobilePush Detail Extract report to extract large amounts of data. The extract report counts only unique opens. The data extract places a ZIP file with the analytics information on an FTP site that you choose.
- **[MobilePush Message Detail Extract Errors](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_mobilepush_message_detail_extract_errors.htm&release=264.0.0&type=5)**  
    On the MobilePush Message Detail Extract, the Status column lists whether the send was successful, and the ServiceResponse column lists any errors with the send. This topic includes information that can help you understand and troubleshoot failures.

#### See Also

- [Create a Standard Report in Analytics Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_re_create_a_report.htm&language=en_US)
- [Push Account Summary](https://help.salesforce.com/s/articleView?id=mktg.mc_re_push_account_summary_report.htm&language=en_US)
- [Push Message Detail](https://help.salesforce.com/s/articleView?id=mktg.mc_re_push_message_detailed_report.htm&language=en_US)
- [Push Message Summary](https://help.salesforce.com/s/articleView?id=mktg.mc_re_push_message_summary_report.htm&language=en_US)