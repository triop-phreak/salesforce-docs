---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1f6fa86957b3f32fe0d89be45d8bc61928066ec1966be9f34665467b6fea0e8
title: Transform Your Emails, Campaigns, and Data with Marketing Cloud Next for Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_mce_parent_mc_next.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mce_parent_mc_next.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83b741dfcb45ddff648f2ec0b503502cb6de6760bc91e8640de0d69d3d1e1312
description: New features improve campaign reporting and data compatibility for Marketing Cloud Next. Marketers can now send Engagement emails via flows, create lockable email templates for use by platform users, and view unified reporting in context.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Transform Your Emails, Campaigns, and Data with Marketing Cloud Next for Engagement

New features improve campaign reporting and data compatibility for Marketing Cloud Next. Marketers can now send Engagement emails via flows, create lockable email templates for use by platform users, and view unified reporting in context.

**Where:** These changes apply to Salesforce Enterprise and Unlimited editions with Marketing Cloud Next for Engagement.

## Build Email Templates for Non-Marketing Users

Distributed Marketing and Alerts functions similarly to the Distributed Marketing functionality that you’re used to. Orgs with Marketing Cloud Next for Engagement can try it out after an admin turns on the feature and adds the required Lightning web components to record pages.

SEE ALSO | _Salesforce Help_: [Distributed Marketing and Alerts Overview](https://help.salesforce.com/s/articleView?id=mktg.mktg_dm_overview.htm&language=en_US)

SEE ALSO | _Salesforce Help_: [Set Up Distributed Marketing and Alerts](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_distributed_marketing.htm&language=en_US)

## Enhance Campaign Reporting with Related Emails

The Marketing Cloud Next campaign record experience continues to evolve for Engagement customers, making it easier for marketers to view, manage, and report on multichannel orchestration. You can now send Marketing Cloud Engagement emails from flows in the Marketing App. On campaign records, we added the Engagement email send element in the Next Steps section and a unified report to the Performance tab.

SEE ALSO | _Salesforce Help_: [Automate Marketing Cloud Engagement Emails from Flow](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_send_mce_email.htm&type=5&language=en_US)

## Unify Legacy Engagement Data for Marketing Cloud Next

Now you can unify your legacy Marketing Cloud Engagement data to use with Marketing Cloud Next. To make sure that incoming and existing Engagement data is compatible with newer features, such as Marketing Performance reports, update your data configuration. Previously, some users with an older data model couldn’t unify their Engagement data in Marketing Cloud Next.

**Where:** These changes don’t apply to most Engagement customers. To confirm if your account requires this configuration, from Salesforce Setup, in the Quick Find box, enter Marketing Cloud Engagement and then select **Unify Data**. If Setup doesn’t include a Unify Data page, the changes don’t apply to your org.

**When:** Data unification for legacy Marketing Cloud Engagement data is available later in Spring '26.

SEE ALSO | _Salesforce Help_: [Unify Legacy Engagement Data](https://help.salesforce.com/s/articleView?id=mktg.mke_unify_data.htm&language=en_US)