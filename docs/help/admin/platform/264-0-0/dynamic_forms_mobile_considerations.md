---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e40abd51532638d1b4c79302e7b390bc1708f1671138b0ad2cf3806de8738a50
title: Dynamic Forms on Mobile Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/dynamic_forms_mobile_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.dynamic_forms_mobile_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53fe349fe41efa9e1aa6b12b5f51cb1ebc6cabc6768b53580922f8ee3637a6cd
description: Keep these considerations in mind when working with Dynamic Forms on mobile.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Dynamic Forms on Mobile Considerations

Keep these considerations in mind when working with Dynamic Forms on mobile.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Lightning App Builder available in: Salesforce Classic (not available in all
            orgs) and Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Lightning pages and Dynamic Forms available in: Lightning Experience and the
            Salesforce mobile app</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p style="margin-bottom:0;">Available in: <strong>Group</strong>
              <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>,
              <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
            </p>
          </td>

        </tr>
      </tbody>
    </table>

- Enabling **Dynamic Forms and Dynamic Highlights Panel on Mobile** then disabling it can cause fields and field sections to be removed from your Dynamic Forms-enabled record pages when viewed on mobile. After disabling **Dynamic Forms and Dynamic Highlights Panel on Mobile**, add the Record Detail - Mobile component to your Dynamic Forms-enabled record pages so that mobile users can still see record fields.
    
    If you no longer want to use Dynamic Forms, remove any field sections and fields from your record pages, then add the Record Detail component instead.
- Enabling **Dynamic Forms and Dynamic Highlights Panel on Mobile** changes the behavior of help text on mobile devices from a modal style to a [lightning-helptext](https://developer.salesforce.com/docs/component-library/bundle/lightning-helptext/documentation) tooltip.
- Record-home offline priming isn’t supported. If you’re using AURA-based priming, you can’t pre-cache your most recently used records.
- Offline draft edits to record pages aren’t supported when Dynamic Forms on Mobile is enabled.
- Visualforce pages appear when viewing a Dynamic Forms-enabled record page on mobile, but not when editing it.
- When you view a Dynamic Forms-enabled record page on a mobile device, tapping the address field results in different behavior depending on whether **Dynamic Forms and Dynamic Highlights Panel on Mobile** is enabled in your org. When it isn’t enabled, tapping an address field opens a prompt to select a map app. When it is enabled, tapping an address field takes you immediately to Google Maps™.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Keep working even when disconnected from the internet with Mobile Offline, available in [Salesforce Mobile App Plus](https://help.salesforce.com/s/articleView?language=en_US&id=sf.salesforce_app_plus.htm).

#### See Also

- [Enable Dynamic Forms on Mobile](https://help.salesforce.com/s/articleView?id=platform.dynamic_forms_on_mobile_enable.htm&release=264.0.0&type=5 "With Dynamic Forms on Mobile, your mobile users can have the same customized experience that your desktop users have.")
- [Break Up Your Record Details with Dynamic Forms](https://help.salesforce.com/s/articleView?id=platform.dynamic_forms_overview.htm&release=264.0.0&type=5 "The more fields that there are on your page layout, the more that the Record Detail component becomes a monolithic block of fields that you can’t customize. With Dynamic Forms, you can migrate the fields and sections from your page layout to individual components in Lightning App Builder. Then you can configure them the same way as the other components on the page - spreading them out across multiple columns and tabs, and dynamically showing and hiding them based on record data, user details, and device type, so that your users get only the fields and sections that they want.")