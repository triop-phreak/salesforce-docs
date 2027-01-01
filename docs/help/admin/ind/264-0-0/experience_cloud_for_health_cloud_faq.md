---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a957f39a1146c61b87f0dab6f8d49f0735dff45eda298214c7938cad4f80e17d
title: Experience Cloud for Health Cloud FAQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/experience_cloud_for_health_cloud_faq.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.experience_cloud_for_health_cloud_faq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08ea2253833477d58fd20868052ab9def4fb2856217c3e7b6002f58aaa1f1082
description: Get answers to common questions about Experience Cloud for Health Cloud, a set of Experience Cloud products designed to work with Health Cloud.
products:
  - Health
release: "264"
---
# Experience Cloud for Health Cloud FAQ

Get answers to common questions about Experience Cloud for Health Cloud, a set of Experience Cloud products designed to work with Health Cloud.

## What is Experience Cloud for Health Cloud?

Experience Cloud for Health Cloud combines Health Cloud objects, components, and flows in industry-specific community portals. Customers can create engaging, personalized, and secure self-service experiences across the patient, member, and partner journeys. Experience Cloud for Health Cloud includes these three products.

- Experience Cloud for Health Cloud — Recommended for B2C use cases such as member-patient collaborations. Released in Summer ’21.
- Experience Cloud Plus for Health Cloud — Recommended for B2C use cases and for B2B use cases such as provider-payer collaboration with more role-based sharing, reports, and dashboards.
- External Apps for Health Cloud — Recommended for B2B use cases that involve working with partners, such as payers working with brokers or suppliers collaborating on manufacturing plans and forecasts. Includes Leads and Opportunities.

The differences between Experience Cloud for Health Cloud and Experience Cloud Plus for Health Cloud are the same as the differences between Experience Cloud and Experience Cloud Plus. The latter provides advanced sharing, more CRUD access to specific objects, customizable dashboards, and more.

For purchasing details, see [Health Cloud Pricing](https://www.salesforce.com/editions-pricing/health-cloud/?d=cta-header-26).

## Is there a Partner Community for Health Cloud?

For scenarios where external brokers need access, External Apps for Health Cloud provisions partner licenses and Health Cloud permission set licenses to the customer org.

Partner Community licenses represent users as Account-Contact records, while Health Cloud represents users as Person Accounts. However, if necessary, an Apex service can programmatically synchronize data between traditional B2B Account-Contact records and parallel or existing Person Account records.

## Can guest users self-register as Person Accounts?

Guest user self-registration is a common use case. For example, a user scheduling a COVID vaccination can self-register before making the appointment.

Experience Cloud builder has a component for self-registration. Also, there are multiple ways to create users as Person Accounts in Experience Cloud.

- [5 Ways to Create Users in Experience Cloud](https://www.learnexperiencecloud.com/s/article/5-Ways-to-Create-Users-in-Experience-Cloud)
- [Self-Registration in Community](https://www.learnexperiencecloud.com/s/news/show-me-how-may-14-2020-MCU5Y634RFSBHR3HNCCEAC4T3JTI)
- [Configure Person Accounts for Self-Registration](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_self_registration_person_accounts.htm&type=5&language=en_US)

## Can Experience Cloud for Health Cloud users access Quote objects?

The Quote object isn’t supported by default in Experience Cloud for Health Cloud and Experience Cloud Plus for Health Cloud licenses. However, with the Sell & Administer Benefits and Distribution Management add-ons, an Apex service gives end users the ability to create and access information from Quotes. For details about add-on products, see [Benefit Sales and Administration Pricing](https://www.salesforce.com/editions-pricing/health-cloud/health-benefit-administration/?d=cta-body-promo-509) and [Distribution Management Pricing](https://www.salesforce.com/editions-pricing/health-cloud/distribution-partner-management/?d=cta-body-promo-510).

## What features are unique to Experience Cloud for Health Cloud products?

Experience Cloud Plus for Health Cloud and External Apps for Health Cloud were launched as part of Emergency Response Management with Contact Tracing. This feature adds a health assessment portal and contact tracing functionality to Health Cloud and provides access to the Contact Encounter and Contact Encounter Participant objects. For example, members can log into Kaiser and submit a health questionnaire or submit contacts for contact tracing purposes.

As Salesforce builds new Health Cloud data model entities and new Lightning Web Component User Interfaces, these become part of the new Experience Cloud for Health Cloud. Support for existing Health Cloud entities and Lightning Web Components continues for legacy Experience Cloud customers. However, over time, more Health Cloud-specific functionality will be accessible via Experience Cloud for Health Cloud only.

For example, if regular Experience Cloud supports the Case object, that support continues. In addition, Experience Cloud for Health Cloud supports the Case object. However, in future Health Cloud releases, new entities are supported only in Experience Cloud for Health Cloud and not in any other Experience Cloud product.

The new digital process automation (DPA) runtime is only available for Experience Cloud for Health Cloud products.

## What if I’ve used Health Cloud and Customer Communities before?

Salesforce previously released components that Health Cloud customers could use with Experience Cloud, and those components remain available and upgradable. However, starting in Summer ’21, customers need the Experience Cloud for Health Cloud products to take advantage of new Experience Cloud components released as part of Health Cloud.

## How do I upgrade from Experience Cloud to Experience Cloud for Health Cloud?

Upgrading from a regular Experience Cloud license to an Experience Cloud for Health Cloud license follows the same process as any license swap—ask your account executive for details. Users must have the Health Cloud permission set license enabled to access Health Cloud objects in Experience Cloud for Health Cloud.

## How do I migrate community users from Service Cloud to Experience Cloud for Health Cloud?

When you upgrade from Service Cloud to Health Cloud, you must convert Contacts to Person Accounts. Also, you must recreate Contact-based community users by sending registration emails.

You can’t convert the portal-enabled Business Accounts or Contacts in Service Cloud to the Person Accounts in Health Cloud. However, if necessary, an Apex service can programmatically synchronize data between traditional B2B Account-Contact records and parallel or existing Person Account records.

## How can I enable site user access for Health Cloud customers?

Site users can use Health Cloud features and objects if they have the Health Cloud for Experience Cloud Sites permission set license and its feature-specific permission sets. For details, see [Experience Cloud Setup Checklist for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.admin_community_tips.htm&release=264.0.0&type=5 "Building an Experience Cloud site is the result of research, mapping goals, and defining your audience. At the same time, you must have all your ducks in a row so the actual implementation process is seamless. You know your org best, but use this general checklist to help you organize what you need for your Health Cloud Experience sites.").