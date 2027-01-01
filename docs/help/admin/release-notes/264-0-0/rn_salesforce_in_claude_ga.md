---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a43c422279c52decb3bad49a13e6b3f13edf462ce746a8dae2833fe3d959aacc
title: Bring Salesforce Data and Skills into Claude (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_salesforce_in_claude_ga.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_salesforce_in_claude_ga.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e836bfe4ec431e7420428de051490fdf3835413c427677a0dca0c0a28a7dec25
description: Give your teams their Salesforce data and ready-to-use skills in Claude. Users ask Claude what they need in their own words and receive answers grounded in the data that they can access in Salesforce. Salesforce in Claude is now generally available, with a new setup path and new skills for Revenue, Marketing, and B2B Commerce.
products:
  - Cross Cloud
release: "264"
---
# Bring Salesforce Data and Skills into Claude (Generally Available)

Give your teams their Salesforce data and ready-to-use skills in Claude. Users ask Claude what they need in their own words and receive answers grounded in the data that they can access in Salesforce. Salesforce in Claude is now generally available, with a new setup path and new skills for Revenue, Marketing, and B2B Commerce.

**Where:** This change applies to Lightning Experience, Salesforce Classic, and the Salesforce mobile app in Enterprise, Performance, Unlimited, and Developer editions. Requires Flex Credits and Claude Team or Claude Enterprise. Some skills require additional Salesforce products or licenses.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Use of Salesforce in Claude is subject to the Order Form Supplement for AIforce Software at [https://www.salesforce.com/company/legal/](https://www.salesforce.com/company/legal/).

**When:** This functionality is available starting December 15, 2026.

**Why:** Salesforce in Claude brings your Salesforce data and skills into the conversations your teams already have in Claude.

- Ready-to-use skills cover Sales, Revenue, Marketing, and B2B Commerce. Skills work with the Salesforce products that your org already has.
- Some Sales skills can send their results to Agentforce Grid, where you can explore and edit the records, enrich them with AI, and take bulk actions.
- When you register Claude in the Headless Toolkit App, Claude gets its own agentic identity. Agentic Security helps you identify, scope, and review Claude's activity.
- Users see and change only what their Salesforce permissions allow. Admins can set further limits with tool restrictions in Claude and scopes in the Headless Toolkit App.

**How:** Turn on Salesforce in Claude in Salesforce Go, and assign the Claude Headless 360 App User permission set to your users. Register Claude in the Headless Toolkit App to get the consumer key, consumer secret, and server URL. Then your Claude admin adds the Salesforce plugin to Claude and rolls it out to your users. See [Set Up Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.set_up_salesforce_in_claude.htm&type=5&language=en_US). To learn how agent actions are billed, see [Billing Considerations for AIforce Agent Actions](https://help.salesforce.com/s/articleView?id=platform.aif_billing.htm&type=5&language=en_US).

If you used the Salesforce in Claude beta, your beta setup doesn't carry over to the generally available version. Your beta connection keeps working for a limited time, so complete the setup for the generally available version. Then your users remove the beta plugin, add the Salesforce plugin, and sign in.

#### See Also

- [_Salesforce Help:_ About Claudeforce](https://help.salesforce.com/s/articleView?id=platform.what_is_claudeforce.htm&type=5&language=en_US)
- [_Salesforce Help:_ Set Up Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.set_up_salesforce_in_claude.htm&type=5&language=en_US)
- [_Salesforce Help:_ Turn On Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.turn_on_salesforce_in_claude.htm&type=5&language=en_US)
- [_Salesforce Help:_ Register Claude in the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.connect_claude_to_salesforce_mcp.htm&type=5&language=en_US)
- [_Salesforce Help:_ Connect Claude to Salesforce and Roll Out the Plugin](https://help.salesforce.com/s/articleView?id=platform.roll_out_the_plugin.htm&type=5&language=en_US)
- [_Salesforce Help:_ Product Areas in Salesforce in Claude](https://help.salesforce.com/s/articleView?id=platform.claude_product_areas.htm&type=5&language=en_US)