---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 241c5399cab1204b7866abf13fa405de6f8c8dfb57ad74e0b1191a350bbb769a
title: Create and Design Content with Ease
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_mktg_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_content.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f79cb6fb5130e459cc37b490d2cbf3b90b2730e05eddc82f8b660aaedacd15c2
description: Get more control over how your marketing content looks, reads, and reaches global audiences. Strengthen brand consistency with custom web fonts, go multilingual with content variants, and tap into live Salesforce data for deeper personalization. Plus, capture web tracking consent with customizable banners in Salesforce CMS and expand your reach with plain text email support.
products:
  - Cross Cloud
release: "262"
---
# Create and Design Content with Ease

Get more control over how your marketing content looks, reads, and reaches global audiences. Strengthen brand consistency with custom web fonts, go multilingual with content variants, and tap into live Salesforce data for deeper personalization. Plus, capture web tracking consent with customizable banners in Salesforce CMS and expand your reach with plain text email support.

**Where:** These changes apply to Salesforce Enterprise and Unlimited editions with Marketing Cloud Next Growth and Advanced editions.

## Design and Customize Consent Banners for Web Tracking in Salesforce CMS

Marketers can now create banners in Salesforce CMS that capture consent for web tracking. You can select different banners for different external sites that you track, giving your team more control over the design and banner content. All marketing landing pages use the same consent banner, but you can select different banners for different external sites that you track activity on. For example, design one banner for your home page and a different banner to use on product pages.

SEE ALSO | _Salesforce Help_: [Configure Web Tracking in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_tracking_parent.htm&type=5&language=en_US)

## Control Personalization Logic in Landing Page Templates

Scale your web content by preconfiguring rule-based dynamic content and cross-object merge fields in landing page templates. New personalization settings in the content editor link variations across multiple components, including locked ones. This update helps launch campaign-ready pages with your brand’s data logic already baked in and prevents accidental edits to critical personalization rules.

SEE ALSO | _Salesforce Help_: [Create and Manage a Landing Page Template in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_lp_template_create.htm&language=en_US)

## Boost User Profiles with Progressive Profiling for Forms

Scale your forms to match each user’s unique profile without asking for information you already have. Marketers can conditionally show or hide fields based on known user attributes to deliver a personalized experience on every visit. This creates an efficient method to present additional, meaningful inputs to audiences, effectively driving the enrichment of user profiles.

SEE ALSO | _Salesforce Help_: [Add Progressive Profiling to Forms](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_forms_add_progressiveprofilingrules.htm&language=en_US)

## Send a Plain Text Version of Your Email

To boost engagement and ensure your reach across all viewing formats, such as secure email clients and screen readers, create a custom plain text version of your email messages. To edit message text, open an email in the editor, and select the Plain Text view.

![An example plain text email in the email builder with the plain text toggle button highlighted at the top of the canvas](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_mktg_plain_text_email.png)

## Personalize Emails with New Data Sources

To use the most current business data to personalize emails, add merge fields to your message content that are based on two new data sources: Salesforce Objects and content variables. Reference live Salesforce Objects, such as Cases or Leads, as direct data sources. Add your own custom content variables to define dynamic placeholders in your content. These content variables can be mapped to any data source available in Salesforce Flow, including MuleSoft and HTTP connectors. Flow populates the content variables at runtime.

SEE ALSO | _Salesforce Help_: [Personalize Marketing Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization.htm&language=en_US)

## Choose the Best Image with Recommenders

Automatically select the best image for each email recipient at send time. Objective-Based Recommenders use each recipient's profile and engagement history to pick an optimal image file from a pool that you define. The recommender keeps learning from opens and clicks to improve future selections.

**When:** This functionality is available starting August 2026.