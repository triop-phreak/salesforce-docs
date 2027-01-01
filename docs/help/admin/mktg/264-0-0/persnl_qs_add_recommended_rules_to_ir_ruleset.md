---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 98e906c578deaa630893f65bf4e6d8ace8973f81b16c3fac5a6eaed6fe070535
title: Add Recommended Rules to Your Identity Resolution Ruleset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_qs_add_recommended_rules_to_ir_ruleset.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_qs_add_recommended_rules_to_ir_ruleset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb8d6ab92c4f69b6b74a4fe9936a1e62e32b4dd9b03e0f3c17b8aa54fe2a7eee
description: To get the most out of Identity Resolution, we recommend adding two custom rules to the Individual object ruleset. First, add a rule to match exact values when a lead converts to a contact. If you use web tracking on Marketing Cloud Next landing pages or a connected external site, add a rule that attributes activity to the correct unified individual.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Add Recommended Rules to Your Identity Resolution Ruleset

To get the most out of Identity Resolution, we recommend adding two custom rules to the Individual object ruleset. First, add a rule to match exact values when a lead converts to a contact. If you use web tracking on Marketing Cloud Next landing pages or a connected external site, add a rule that attributes activity to the correct unified individual.

Because Salesforce Personalization supports real-time identity resolution, you can also configure rules that best support your business needs and use cases. Consider these notes as you develop your strategy.

- Real-time identity resolution is supported on exact match and exact normalized matching for emails and phone numbers.
- Fuzzy matching conditions are batch processed at the data lake level.
- To make sure that real-time data is applied to identity resolutions, use the unified individual object for your profile data graph.

For more recommendations, see [Real-Time Identity Resolution for Personalization](https://help.salesforce.com/s/articleView?language=en_US&id=mktg.mktg_admin_data_identity_resolution.htm&type=5).

1. Go to the Identity Resolutions tab, and then open the ruleset that you created for the Individual object.
2. Under Match Rules, click **Edit**, and then click **Next**.
3. Click **Add Match Rule**.
4. Click **Custom Rule**, and then click **Next**.
5. Name your rule. For example, "Lead to Contact" or "Device Visitor Identification."
6. Select the match criteria.
    1. For Data Model Object, select **Identity Match**.
    2. For Field, select **Identity Match Type**.
    3. For Match Method, select **Exact**.
7. Under Advanced Settings, click **Configure**, and then enter the Identity Match Type for the first custom rule.
    - For lead to contact conversion, enter lead-to-contact.
    - For web tracking attribution, enter device-to-known.
8. Click **Back To Basic Settings**, and then click **Next**.
9. To add the second rule, repeat steps 3 through 8 and use the remaining Identity Match Type.
10. Save your work.