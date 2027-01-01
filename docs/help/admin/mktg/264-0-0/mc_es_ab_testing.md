---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 352ab582205c4521b2845c3a296872256ce105477fe4566158e458947e277fa1
title: A/B Testing in Email Studio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_ab_testing.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_ab_testing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a85f3de751f3d96313d6b894e535607bd50c82a2fe792c8e527c0632641894a8
description: A/B Testing is a market testing method in which you send two versions of your Email Studio communication to two test audiences from your subscriber list. Track which version receives the highest unique open rate or highest click-through rate and send that version to all remaining subscribers.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# A/B Testing in Email Studio

A/B Testing is a market testing method in which you send two versions of your Email Studio communication to two test audiences from your subscriber list. Track which version receives the highest unique open rate or highest click-through rate and send that version to all remaining subscribers.

Continually testing these variables over time allows you to optimize your email campaigns to deliver more targeted and relevant messages to your subscribers. Through automating the testing process, you can save valuable time and resources. You can test the following elements:

 
| Test Type | Description |
| --- | --- |
| Subject Line | Create 2 different subject lines and track which performs better. Each subject line has a 256 character limit. |
| Email | Select 2 different emails and track which email send performs better. |
| Content Area | Select an email that contains at least two different content areas and track which content area performs better. |
| From Name | Create 2 different from names and track which email send performs better. You can select an existing from name in your account, or manually enter a From name to use. To add more from name options to your account, create an additional user. |
| Send Time | Select 2 different dates and times to send and track which time performs better. |
| Preheaders | Create 2 different preheaders and track which preheader performs better. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note You can run an A/B test on an email that contains dynamic content, a dynamic subject line, or AMPscript. The exception is a dynamic subject line when you’re running a subject line A/B test and testing two emails. When testing two emails that contain a dynamic subject line, the default subject line is always used. Use AMPscript in the subject line instead of dynamic content. If you experience issues, contact Global Support.

The system randomly selects which subscribers receive test and remainder, allowing you to use the same set of subscribers for A/B tests in the future Send the winning version to the remainder of your subscribers automatically when the winner is determined or to come back and manually perform the send.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_note.png)

Note While A/B testing is a part of the test process, you’re sending to real subscribers, so ensure that you send a polished, final product. Use A/B testing before you execute your final send but after you have reviewed and performed test sends.

- **[A/B Test Overview](https://help.salesforce.com/s/articleView?id=mktg.mc_es_abtesting_dashboard.htm&release=264.0.0&type=5)**  
    Use standard A/B Testing to determine which version of your Marketing Cloud Engagement email receives the highest click-through rate or highest unique open rate. After reviewing, send the best performing version to your remaining subscribers.
- **[Cancel A/B Test](https://help.salesforce.com/s/articleView?id=mktg.mc_es_abtest_cancel.htm&release=264.0.0&type=5)**  
    You can cancel an A/B Test in Email Studio before completion. However, the current stage of the process completes.
- **[Configure A/B Test in Email Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_es_abtest_configure.htm&release=264.0.0&type=5)**  
    Create A/B Tests to send two versions of your message to two test audiences from your subscriber list in Marketing Cloud Engagement.
- **[A/B Test Duplicate](https://help.salesforce.com/s/articleView?id=mktg.mc_es_abtest_duplicate.htm&release=264.0.0&type=5)**  
    Create an A/B Test in Email Studio by copying the conditions from an existing test. If you set up an A/B test to test the Subject Line and determine the winner by the highest open rate, you can create the same test again without reconfiguring those settings.
- **[Edit A/B Test](https://help.salesforce.com/s/articleView?id=mktg.mc_es_abtest_edit.htm&release=264.0.0&type=5)**  
    You can edit A/B tests in Email Studio.
- **[Track A/B Test](https://help.salesforce.com/s/articleView?id=mktg.mc_es_abtest_tracking.htm&release=264.0.0&type=5)**  
    You can view near real-time results for A/B Test sends in Email Studio.