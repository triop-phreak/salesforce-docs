---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8167482aa001ec6bea9707f75df7830a98080aeb61ebe9d3ef30dcbc0e3aa916
title: Return Customer Profile Details as Personalized Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_persnl_profile_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_persnl_profile_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f376d21be2f98d498ffd3472ce2865cfad7d395fd97c1014427907d12c46f65
description: Use the Profile Data personalization type to include customer details, such as a first name or loyalty tier, in decision responses. Profile data personalization points work with Data 360 real-time capabilities, so Salesforce Personalization isn’t required to use them. Profile data decisions also don’t count toward Salesforce Personalization credit consumption.
products:
  - Cross Cloud
release: "264"
---
# Return Customer Profile Details as Personalized Content

Use the Profile Data personalization type to include customer details, such as a first name or loyalty tier, in decision responses. Profile data personalization points work with Data 360 real-time capabilities, so Salesforce Personalization isn’t required to use them. Profile data decisions also don’t count toward Salesforce Personalization credit consumption.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Unlimited, and Developer editions with Data 360 real-time capabilities.

**How:** Create a personalization content schema, select the **Profile Data** personalization type, and add personalization attributes. Then use the content schema with a profile data personalization point. When you add a decision to the personalization point, use only merge fields to set each personalization attribute value. Free-form text values aren’t supported for profile data personalization attributes.

#### See Also

- [_Salesforce Help:_ Configure a Personalization Content Schema](https://help.salesforce.com/s/articleView?id=mktg.https://help.salesforce.com/s/articleView?id=mktg.persnl_content_schema_configure.htm&language=en_US)