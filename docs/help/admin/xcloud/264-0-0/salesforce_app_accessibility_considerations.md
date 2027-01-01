---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b0bf65c2daf8b0e849228f5b776cc1a69c78ac48b264862b6a7ea8c4ab574bd
title: Salesforce Mobile App Accessibility Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_accessibility_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_accessibility_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14d06b06a439085df02be69b18d5b2716dc8cca42d3181ed98c5e403b738f71f
description: The Salesforce mobile app provides users working with screen readers and other accessibility features a fully accessible mobile experience. If you use the Salesforce mobile app with an assistive device, keep these tips in mind.
products:
  - Mobile App Mobile App Mobile App
  - Cross Cloud Cross Cloud Cross Cloud
release: "264"
---
# Salesforce Mobile App Accessibility Considerations

The Salesforce mobile app provides users working with screen readers and other accessibility features a fully accessible mobile experience. If you use the Salesforce mobile app with an assistive device, keep these tips in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for the Salesforce mobile app available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup available in Salesforce Classic in: all editions except <strong>Database.com</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup available in Lightning Experience in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

The Salesforce mobile app works with all the accessibility features built into your mobile device, including VoiceOver and AssistiveTouch on iOS devices and TalkBack and Explore by Touch on Android devices. The following, however, are known issues that affect those accessibility features.

If you’re using assistive technology on an iOS device, consider these known issues:

- When VoiceOver is enabled, three-finger scrolling isn’t available on some pages. In this case, use the buttons on the top and bottom of the screen to scroll vertically and the buttons on the left and right of the screen to scroll horizontally.
- Using pinch and spread to zoom isn’t currently supported. To zoom, use the iOS zoom function.
- On Android devices, a two-finger swipe on any page triggers a refresh of that page.
- On iOS devices, a three-finger swipe scrolls the page up and down. To refresh the page, activate the refresh button using VoiceOver.