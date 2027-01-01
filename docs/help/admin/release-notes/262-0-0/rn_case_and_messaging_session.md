---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a644d0bb16235d5a0269f7176024da1dc70bc23d6018f0ff497ca59a7dadab16
title: Report on Messaging Sessions that Relate to a Case
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_case_and_messaging_session.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_case_and_messaging_session.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a28f25ecde1b93de06076b6bae65a7e6396b2946123656e7716fabece2d4ed7
description: Select Messaging Sessions as a related object on the Cases object in a custom report type. Previously, you couldn’t view messaging sessions per case using a custom report type.
products:
  - Cross Cloud
release: "262"
---
# Report on Messaging Sessions that Relate to a Case

Select Messaging Sessions as a related object on the Cases object in a custom report type. Previously, you couldn’t view messaging sessions per case using a custom report type.

**Where:** This change applies to Enhanced Messaging channels and Enhanced Chat. [View required editions](https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&language=en_US).

**How:** In the Custom Report Types Builder, select **Cases** as the primary object and fill out the rest of the report type details. On page 2 of the builder, choose **Click** to relate another object, and select **Messaging Sessions**. Finish building your report.

![Page 2 of the Custom Report Type Builder with Cases selected as the primary object and Messaging Sessions being selected as the related object.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_cases_and_messaging_sessions.png)

#### See Also

- [_Salesforce Help:_ Create a Custom Report Type in the Enhanced Custom Report Type Builder](https://help.salesforce.com/s/articleView?id=xcloud.reports_enhanced_defining_report_types.htm&language=en_US)
- [_Salesforce Help:_ Report on Messaging Activity in Service Cloud](https://help.salesforce.com/s/articleView?id=service.messaging_reporting.htm&language=en_US)