---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b741631034c91274c121af1ddd597921fdaae115e4122bd73cd2394e8756a7e7
title: Membership Processing Best Practices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_membership_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_membership_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36005c5d3bcb95a67e81285eb55e20f9153d2f2ce8d42219985a7733a1e63fe6
description: Processing membership when many members are added in a single transaction can result in significant lockout times. Limiting the number of users per transaction can speed up processing time. Follow these best practices to minimize the impact of processing times on members.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Membership Processing Best Practices

Processing membership when many members are added in a single transaction can result in significant lockout times. Limiting the number of users per transaction can speed up processing time. Follow these best practices to minimize the impact of processing times on members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Plan Ahead of the Go Live Date

A few things to keep in mind when planning to add or remove members to a site or portal:

- The number of members that are added or removed affects the processing time. The more members that are processed, the more time it takes to complete the process. When processing over a million users, the processing time can take hours.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note Governor limits ensure that only 10 million users are processed at a time. Attempting to process more than 10 million at a time results in an error.
- When processing members, the site or portal is locked and admins can’t make more changes to it. New Experience Cloud site members aren’t able to access the site until processing is complete, but existing members still have access. Plan for a maintenance window and communicate as necessary with your members.
- To get an approximate estimate of the processing time, test the deployment in a sandbox environment with a similar setup before deploying in production.
- Schedule membership updates for a time when traffic in the site is known to be low.

Organize Members into Smaller Groups

Organizing members into smaller groups cuts down on processing time. The following strategies can help reduce the number of members being processed at a time:

- Membership processing adds both active and inactive members of a profile or permission set to the portal or site. Remove inactive members from profiles and permission sets if you don’t need to track them.
- Go live with high-priority members first. Then add the rest of the group in order of priority.
- Add profiles and permission sets in small batches. For example, if you’re adding 10 million members, put them into buckets of 1 million per profile or permission set.
- Removing profiles or permission sets from the portal or site takes longer than adding them. Make sure that those profiles or permission sets are required before you add them so you don’t have to remove them later.

Other Considerations

When processing members:

- Don’t add and remove profiles or permission sets at the same time.
- Don’t add or remove users from profiles or permission sets while membership is processing.
- Don’t allow user self-registration while membership is processing.

Contact Salesforce Customer Support for further assistance.

#### See Also

- [Assign Salesforce Site Error Pages](https://help.salesforce.com/s/articleView?id=platform.sites_error_pages.htm&type=5&language=en_US)