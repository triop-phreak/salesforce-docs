---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 724ff2cf80a5df1ac9911ccc33ee1ad2b56bc33e0fe7c33afb0cc687d0e81b40
title: Real-Time Identity Resolution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_identity_resolution_real_time.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_real_time.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09870f8a1c37b5a9ba5e2b45f87bd54e480b768b9330725968c761dbfd2328f0
description: Real-time identity resolution identifies customers in milliseconds so you can personalize your site or communications during an engagement.
products:
  - Data 360
release: "264"
---
# Real-Time Identity Resolution

Real-time identity resolution identifies customers in milliseconds so you can personalize your site or communications during an engagement.

Real-time identity resolution is performed by comparing profile information for an active user with existing profiles using the rules in an existing ruleset. To designate a ruleset for real-time identity resolution, use its output as the input for a real-time data graph.

If you use a ruleset for real-time identity resolution, all match rule criteria will be run using exact or exact normalized match methods, even if you selected a different match method when configuring the ruleset. Match on Blank is ignored in real-time runs.

Profile information that’s received for real-time identity resolution is also stored and unified to a profile during the next scheduled ruleset run using your selected match method. Unifying real-time identity information via the scheduled ruleset run to ensure your unified profiles contain the most complete and updated information about your customers.

#### See Also

- [_Salesforce Help_: Unify Individual Profiles in Real Time](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_unify_realtime.htm&release=264.0.0&type=5 "Real-time profile unification reviews profile information immediately and completes real-time profile matching in milliseconds. Real-time matching matches information about an active end user to a unified profile so that you can personalize your app or website within milliseconds.")
- [_Salesforce Help_: Configure Real-Time Matching](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_configure_real_time_matching.htm&release=264.0.0&type=5 "You can configure any ruleset for real-time matching after its first ruleset run is completed by creating a real-time data graph based on the ruleset’s output unified profile data model object.")