---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c3f36aa514e52f884177e44cfcd599726d5351954d20078600c93cd5660d0e5
title: Deferred Sharing Calculations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/draes/guides/cce/draes/draes-tools-deferred-sharing-maintenance.md
canonical_url: https://developer.salesforce.com/docs/platform/draes/guide/draes-tools-deferred-sharing-maintenance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39d90884f2f2fb6cdf737b205c6b212deddaeefb32a6b2207553c68ef1744ba2
products:
  - Security
---

# Deferred Sharing Calculations

Performing a large number of configuration changes can lead to long sharing rule evaluations or timeouts. To avoid these issues, you can suspend sharing calculations, specifically for sharing rules and group membership, then resume calculations during an organization's maintenance period.

In addition to all the technical concerns a Salesforce admin must manage to perform a major realignment, they must also coordinate closely with the business to ensure that end users aren’t adversely affected when access rights are being adjusted. In an enterprise environment in which multiple systems are continually processing updates, it can be difficult to schedule an organization or sharing rule change that can take substantial time to complete. Deferred sharing calculations can help with increasing the predictability of these kinds of updates.

Here’s how deferred sharing calculations works.

1.  Based on requests from the business, a Salesforce admin identifies changes to the role hierarchy and group membership, or updates to sharing rules.
2.  Given best estimates of the remaining overall work, the admin negotiates a maintenance window for completing the processing.

    **tip:** This window should be modeled in a full copy sandbox to get the best estimate possible.

3.  Instead of processing each separate update and waiting for it to complete, the admin prepares all the information required to perform all updates ahead of the planned maintenance window.
4.  At the start of the maintenance window, the admin uses the deferral feature to essentially “turn off” group membership or sharing rule calculations, and then makes all the desired changes at the same time.

    **note:** You can choose to only defer sharing rules calculations. However, if you defer group membership calculations, sharing rule calculations are automatically deferred.

5.  After the changes have completed, the admin resumes group membership and sharing rule calculations.
6.  At this point, the system is in a state that requires a full recalculation of all sharing rules for user access rights to be complete and accurate. The admin can recalculate sharing rules immediately or wait to start the process at a later time. After the sharing rule recalculation has completed, all the access changes take effect.

When using the deferred sharing features, it's especially important to test the whole process in a full copy sandbox as you don’t want to defer sharing calculations for longer than is necessary. This practice helps benchmark how long the overall recalculation is likely to take in production and smooth out any kinks in orchestrating deferred sharing calculations. The full copy sandbox should mimic your current product environment as closely as possible. We recommend using a sandbox refreshed within the last 30 days that reflects all major changes.

**note:** Deferring sharing calculations doesn’t defer the recalculation of some sharing changes in order to preserve data integrity. These calculations that can't be suspended can take significant time to process based on the org's settings and data volume. [Group membership locking](https://developer.salesforce.com/docs/platform/draes/guide/draes-group-membership-locking.md) can also still occur while sharing calculations are deferred.

## Who’s a Good Candidate for Deferred Sharing?

There are two main criteria for determining whether deferred sharing calculation is the right tool for your organization: the size and complexity of your realignment activities, and the flexibility you have to arrange a maintenance window with your customers. If you find that organizational changes and sharing rule updates typically complete quickly enough to be scheduled into the workday and weekend downtimes in your use of the service, you’re unlikely to benefit substantially from this feature. On the other hand, if you’re able to negotiate downtime with your business customers and have been struggling to complete updates in a timely fashion, deferred sharing can be a good solution to your problem.

