---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2bb0842dcc74c3473d58dad26bf2703e9186af20587777df3f923b68b0c4f8d
title: Guide Your Users Through Interactive Troubleshooting for Proactive Scenarios
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_guide_your_users_through_interactive_troubleshooting_for_proactive_scenarios.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_guide_your_users_through_interactive_troubleshooting_for_proactive_scenarios.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d6093652e918efac12e5f00351d996b7deb21347593ff7e1cdfa8af5e34c521
description: Help service reps proactively resolve customer issues by generating AI-driven troubleshooting plans when no automation exists. Service reps define a scenario prompt during campaign planning, and Agentforce Service agent uses it to guide customers through a tailored troubleshooting session after they open an outreach. This approach broadens coverage of proactive issues, accelerates resolution, and captures conversation traces to improve future troubleshooting plans.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Guide Your Users Through Interactive Troubleshooting for Proactive Scenarios

Help service reps proactively resolve customer issues by generating AI-driven troubleshooting plans when no automation exists. Service reps define a scenario prompt during campaign planning, and Agentforce Service agent uses it to guide customers through a tailored troubleshooting session after they open an outreach. This approach broadens coverage of proactive issues, accelerates resolution, and captures conversation traces to improve future troubleshooting plans.

**Where:** This change applies to Aura or LWR sites accessed through Lightning Experience and Salesforce Classic in Enterprise, Professional, Unlimited, and Developer editions. Also, applies to Proactive Service Add-on, Proactive Service For Community Add-on, and Unified Catalog Add-on.

**Who:** This change is available to users with the ServiceDeskUser or Service User license, and those assigned Data Cloud or Service Cloud user licenses. Customers accessing Experience Cloud sites must have Customer Community Plus licenses.

**Why:** Service reps can now guide customers through interactive troubleshooting when no prebuilt automation exists. AI-driven plans walk customers through tailored steps to diagnose and resolve issues, reducing dependency on screen flows and providing conversation data to optimize future troubleshooting.

**How:** In the scenario configuration, select guided troubleshooting as the resolution method and provide a scenario prompt. When a customer opens the Experience Cloud site and the resolution type is interactive troubleshooting, Agentforce Service agent begins the session using the provided prompt. All interactions are captured automatically for analysis and optimization.