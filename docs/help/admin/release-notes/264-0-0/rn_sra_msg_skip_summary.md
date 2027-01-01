---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c443c713255ccc294460322899e35d37343fe331dc71cb502d6966b02db39ba4
title: Choose When Messaging Dynamic Service Plans Start
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sra_msg_skip_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_msg_skip_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 93713164978a467a5fe982b537dbe8ce8b3c10ae38a291368d412f41e71868fe
description: Service Assistant for Messaging now skips the service plan summary and shows the first step of the dynamic plan right away, so reps start resolving customer issues faster. Previously, reps waited for the service plan summary to generate and then clicked Start Plan to see the first step. Alternatively, if you turned on Start Plans Automatically was on, service reps waited for the service plan summary to generate and then the first step appeared automatically after the summary.
products:
  - Cross Cloud
release: "264"
---
# Choose When Messaging Dynamic Service Plans Start

Service Assistant for Messaging now skips the service plan summary and shows the first step of the dynamic plan right away, so reps start resolving customer issues faster. Previously, reps waited for the service plan summary to generate and then clicked Start Plan to see the first step. Alternatively, if you turned on Start Plans Automatically was on, service reps waited for the service plan summary to generate and then the first step appeared automatically after the summary.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions, and in Agentforce for Service and Agentforce 1 editions. This feature requires the Service Planner and Adaptive Experience add-ons.

**Feature Support:** This change applies to Service Assistant for Messaging.

**When:** This feature is generally available starting November 3, 2026.

**Who:**

- To turn on Skip Plan Summary or Start Plans Automatically, you need the Service Planner Builder permission set.
- To have service plans start automatically, service reps need the Service Planner User permission set.

**Why:** Service reps working live messaging conversations need resolution assistance fast, without waiting for a plan summary to generate or manually clicking Start Plan. You can now configure how service plans start for messaging sessions in the Choose Your Plan Speed section of the Messaging tab. This section replaces the Start Plans Automatically setting. You select one of these plan speeds, and they’re mutually exclusive. When you turn on one, the other turns off:

- **Standard (default)**: When Service Assistant identifies the customer’s issue, it generates a service plan summary, and then reps manually click **Start Plan**. The Standard plan speed is on by default.
- **Faster**: When Service Assistant identifies the customer’s issue, service reps see a plan summary, and then the first step of the plan automatically generates. This plan speed replaces turning on **Start Plans Automatically** that was previously available in the Dynamic Plans section. See [Start Messaging Service Plans Automatically](https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_msg_auto_start.htm&release=264&type=5&language=en_US).
- **Fastest**: When Service Assistant identifies the customer’s issue, service reps see the first step of the plan. Reps don’t see a plan summary or a Start Plan button.

**How:** From the Messaging tab of the Service Assistant Setup page, turn on **Dynamic Plans**. Then, under Choose Your Plan Speed, turn on a plan speed. Standard is enabled by default. If you previously turned on **Start Plans Automatically**, your plan speed is automatically set to **Faster**.

![Choose Your Plan Speed section showing the Standard, Faster, and Fastest plan speeds, with Fastest selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sra_msg_dp_automate.png)

When Standard is enabled, the service plan summary generates and start plan button shows.

![Choose Your Plan Speed section showing the Standard, Faster, and Fastest plan speeds, with Fastest selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sra__speed_standard.png)

When Faster is enabled, the service plan summary generates and is immediately followed by the first plan step. There’s no Start Plan button.

![Choose Your Plan Speed section showing the Standard, Faster, and Fastest plan speeds, with Fastest selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sra_speed_faster.png)

When Fastest is turned on, the first step of the service plan shows.

![Choose Your Plan Speed section showing the Standard, Faster, and Fastest plan speeds, with Fastest selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sra__speed_fastest.png)

#### See Also

- [_Salesforce Help:_ Customize Dynamic Plans](https://help.salesforce.com/s/articleView?id=service.sp_dp_customize.htm&language=en_US)
- [_Salesforce Help:_ Turn on Automatic Plan Start for Messaging](https://help.salesforce.com/s/articleView?id=service.sp_dp_start_messaging.htm&language=en_US)