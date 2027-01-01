---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93bb7caef2217ca7bdb541fd7cf831fd145e9ede40833d8b0e0ad597dc80decc
title: Monitor App Security Controls on the Insights Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_monitor_app_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_monitor_app_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34a1efbabac8831af3afe9d95d0f89e285a64b60f22ca4d8a75b7127117a21b8
description: Review the security controls of the external client apps and connected apps in your org on the Insights page. Verify that your apps are compliant, and manage their security controls. Monitor the status of both enabled and disabled apps whether they are local or developed outside your org.
products:
  - Cross Cloud
release: "264"
---
# Monitor App Security Controls on the Insights Page

Review the security controls of the external client apps and connected apps in your org on the Insights page. Verify that your apps are compliant, and manage their security controls. Monitor the status of both enabled and disabled apps whether they are local or developed outside your org.

**Where:** This change applies to Lightning Experience in all editions.

**How:** From Setup, in the Quick Find box, enter Insights, and then select Insights. In the Security Controls column, find apps that are missing controls. To see which controls an app is missing, select Configure Security Posture from the app's actions menu. For a local app, click Manage App in the Security Posture window to open the app's settings and turn on the missing controls. For a packaged app, contact the app developer, or click Disable to turn off the app until the developer updates it.

#### See Also

- [_Salesforce Help_: Monitor App Security on the Insights Page](https://help.salesforce.com/s/articleView?id=xcloud.monitor_app_insights.htm&language=en_US)