---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9c258b3fdef611ec8269214a5f3f2f8aa7ff51add9e28b503d7da4f51850f4b
title: Plan Your Performance Priming Rollout Strategy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_perf_priming_rollout_strategy.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_perf_priming_rollout_strategy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd10e932fd08cacc44548232df40709c3a0815c1f0610c3325e76387ae6f98bc
description: Follow these guidelines to ensure a smooth Performance Priming launch.
products:
  - Field Service
release: "264"
---
# Plan Your Performance Priming Rollout Strategy

Follow these guidelines to ensure a smooth Performance Priming launch.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

Performance Priming automatically generates briefcases using Service Appointment list views. Ensure that the filters for these list views are consistent across your sandbox and production environments.

When you update org configurations or roll out any new Field Service mobile features, you may need to log out mobile workers. Logging out mobile workers clears cached data, which requires a full download the next time the app is used. If all mobile workers log out and re-prime at the same time, this can place heavy load on your servers and impact performance. To avoid these issues, follow these best practices.

1. **Stagger logouts**: Don’t log out all mobile workers at once. Instead, log them out in small groups, for example, by region, shift, or team.
2. **Roll out configuration changes gradually:** Apply updates to a limited group first. Verify performance before extending the changes to more users.
3. **Stagger feature rollouts:** When enabling new functionality, including priming improvements, release to subsets of mobile workers over time.
4. **Monitor and adjust:** After each group, check performance, sync times, and error rates. Use these metrics to inform and plan following waves of the rollout.
5. **Communicate with mobile workers:** Let mobile workers know when to expect a logout and re-login. Provide details on timing, expected behavior, and troubleshooting steps.