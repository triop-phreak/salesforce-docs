---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b87c0644f1d237381746165306ef66f9e44e7e47fa52e329e338628eebe80c65
title: Get Better Right-to-Left Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_lwc_release_manager_rtl.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_release_manager_rtl.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd91880caa2aa52f7fa93382300b336cfdd54fd8c54e4a678981acfadca8b8b1
description: Enjoy better right-to-left (RTL) support in Lightning Experience for orgs that use an RTL language like Arabic or Hebrew. Improvements include corrections to a wide range of layout, spacing, icon mirroring, border direction, and text alignment.
products:
  - Cross Cloud
release: "262"
---
# Get Better Right-to-Left Support

Enjoy better right-to-left (RTL) support in Lightning Experience for orgs that use an RTL language like Arabic or Hebrew. Improvements include corrections to a wide range of layout, spacing, icon mirroring, border direction, and text alignment.

**Where:** This change applies to Lightning Experience in all editions. This change is available only to organizations that have opted in to the Dev channel in Salesforce Release Manager.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note The Dev Channel provides access to features that are not generally available and have been designated as pilot, beta, limited release, or developer preview. Their use is at the Customer’s sole discretion and is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/).

**How:** To view improved right-to-left (RTL) support in Lightning Experience, opt in to the Dev channel in [Salesforce Release Manager](https://help.salesforce.com/s/articleView?id=release-notes.rn_lwc_release_manager.htm&release=262.0.0&type=5 "With Salesforce Release Manager, your organization can preview and test upcoming features in sandboxes by using the Development (Dev) channel. Salesforce Release Manager accelerates innovation, improves long-term quality, and provides you with greater control over feature consumption. Your feedback helps us improve the feature quality and shape the future of the product.").

From your personal settings, enter Time Zone in the Quick Find box, then select **Language and Time Zone**. For Language, select an RTL language, such as Arabic or Hebrew, and click **Save**. Navigate in Lightning Experience and observe proper layout behavior for RTL languages for these product areas:

- **Actions and Recommendations**: Corrected the spacing and help text icon positioning on the New Deployment page, aligned content, and consistent padding in setup wizards
- **Channel Revenue Management**: Corrected the text alignment in the Price Protection setting, price protection filter panel, price protection detail container, and icon mirroring in the pagination
- **Chatter Feeds**: Corrected the ellipsis rendering in the Thanks badge, positioning for the publisher paper clip icon, and indentation in threaded reply
- **Einstein Activity Capture**: Corrected the positioning of the expand and collapse toggle icon for email messages in the activity timeline
- **Einstein Conversation Insights**: Corrected the banner layout in for the Call Coaching settings, border direction in Analytics home warning banner, and positioning for the blue active indicator on the navigation items in Analytics home
- **Embedded Service**: Corrected the positioning for toast notifications
- Flow Builder: Corrected the padding and margin in action list tab and flow, default flow, flow script, channel settings steps, and default flows selector
- **Knowledge**: Corrected the table corners in the tile view for the article feedback responses
- **Knowledge Maps**: Corrected the chevron icon for the previous and next navigation
- **Knowledge Search**: Corrected icon positioning in the article summary within the search result
- **Live Agent**: Corrected the positioning for the icons and action buttons
- **Marketing Cloud Engagement**: Corrected the spacing for divider elements in the Journey Builder, border positioning on the Preview and Test page, and help icon positioning on the Stop Display label.
- **Records**: Corrected the positioning and padding for date picker elements such as the month and year navigation buttons, aligned day-of-week column headers, corrected margins for calendar grid cells, and keyboard navigation for dates
- **Service Catalog**: Corrected the margin for eligibility rule record, the spacing for the helptext in the setup catalog get started page, and catalog item layout
- **Service Cloud Digital Engagement**: Corrected margin, padding, text, and other UI elements for email participants and summaries
- **Service Cloud Voice**: Corrected the positioning of the spinner in the play preview button
- **Salesforce Go**: Corrected the positioning of the step action link in the guidance panel, and margin for the decorative action icon (video, external link, walkthrough)

Improved RTL support includes:

- Replaced directional CSS properties with logical equivalents
- Updated positioning properties such as `left`, `right`, `margin-left`, and `margin-right` with their logical counterparts: `inset-inline-start`, `inset-inline-end`, `margin-inline-start`, and `margin-inline-end`
- Converted text alignment properties such as `text-align: left` to `text-align: start`
- Replaced physical properties such as `margin-left` and `margin-right` with `margin-inline-start` and `margin-inline-end`