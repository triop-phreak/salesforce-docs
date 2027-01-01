---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 397503640cb8b8f663650725fefd248b1ec4a63b36de34203c540c77c12b39f1
title: Spam Complaint Bucketing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_re_spam_complaint_bucketing.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_re_spam_complaint_bucketing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccfe34691fdd5b2210ebcb7d57b11350977d97f0d6020d6a79e3a2858081e826
description: Learn how Spam Complaint Bucketing for email sends works in the Reports tool.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Spam Complaint Bucketing

Learn how Spam Complaint Bucketing for email sends works in the Reports tool.

Your spam complaint rate is calculated by dividing the number of complaints received per day by the number of subscribers who received your message. The spam complaint bucketing process provides a more accurate view of spam complaint rates; particularly when displaying data breakdown by day.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_example.png)

Example

Suppose that you send an email to 10 subscribers on Tuesday. You receive no complaints about that email on Tuesday. However, you get one complaint on Wednesday and one on Thursday. If you look in the tracking section of the application, you see one complaint recorded for Wednesday and one for Thursday. However, when you run this report, you see that the two complaints are attributed to the send on Tuesday. This works out to a 20 percent complaint rate because all complaints are bucketed with the sends.

If the send and complaints fell into different buckets your complaint rate would be negatively impacted. In the prior example, if you send to 10 subscribers on Tuesday and receive no complaints that day, your complaint rate for Tuesday is zero. However, with one complaint received on Wednesday and one on Thursday, your complaint rate for those days would be greater than 100%.