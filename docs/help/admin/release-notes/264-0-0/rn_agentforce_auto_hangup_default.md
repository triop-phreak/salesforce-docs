---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a79b8180bb7279e1f01ba0ad96f6c9269c0868adb07e0b9ef4cc71ab3f51d10
title: Review Your Agents Now That Auto-Hangup Is On by Default
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_auto_hangup_default.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_auto_hangup_default.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63a4c0b1f7761ff1518657ff13fc7f512583738889d51b38fca6f89f9d56b84a
description: Auto-Hangup is now on by default, so Agentforce Voice agents end a call when they determine that the caller's request is fully addressed. Agents with an explicit auto_hangup value keep that value, and the connection-level setting is removed. To turn Auto-Hangup off for an agent, add one line to the config block of its Agent Script.
products:
  - Cross Cloud
release: "264"
---
# Review Your Agents Now That Auto-Hangup Is On by Default

Auto-Hangup is now on by default, so Agentforce Voice agents end a call when they determine that the caller's request is fully addressed. Agents with an explicit `auto_hangup` value keep that value, and the connection-level setting is removed. To turn Auto-Hangup off for an agent, add one line to the config block of its Agent Script.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions, and [Salesforce Voice add-ons](https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&type=5&language=en_US).

**When:** This change is available on a rolling basis in Salesforce orgs upgraded to Winter ’27 starting the week of November 9, 2026. Go to [trust.salesforce.com](http://trust.salesforce.com/) for exact dates.

**How:** Auto-Hangup is on by default. The connection-level setting and the `auto_hangup` canvas input are removed. Agents with an explicit `auto_hangup` value keep that value. Agents without one, which were treated as off before, now end calls when they determine that the caller's request is fully addressed. New agents have Auto-Hangup on and don't show an `auto_hangup` setup. This change applies to all Telephony connections, including Agentforce Contact Center and partner telephony. What you need to check depends on your telephony:

- If you use partner telephony and Auto Disconnect is on, a call that the agent ends returns to your telephony vendor and interactive voice response (IVR) flow. Calls that used to stay connected can now reach your IVR and, from there, a rep. Make sure that your IVR reads the `DisconnectReason` field on the VoiceCall record and releases calls that the agent ended: Bot Terminated, Customer Intent Fulfilled, Customer Unresponsive, or Maximum Duration Reached.
- If you use partner telephony and Auto Disconnect is off, which is the default, the call stays connected until the caller hangs up.
- If you use Agentforce Contact Center, Service Cloud routes the call after the agent ends it. Check that your routing handles calls that the agent ended, so that they don't reach a rep unexpectedly.

To turn Auto-Hangup off for an agent, add this line to the `config` block of the agent's Agent Script:

```
additional_parameter__disabled_topics: "End_Session"
```

#### See Also

- [_Salesforce Help_: Manage Auto-Hangup for Agentforce Voice](https://help.salesforce.com/s/articleView?id=ai.agentforce_voice_auto_hangup.htm&type=5&language=en_US)