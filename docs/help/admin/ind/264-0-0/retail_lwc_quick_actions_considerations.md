---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58fbae2af88f4e7b49f5bfb8365c9a1a5da70d229578983aa54ea828cabb4072
title: LWC Quick Actions Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_lwc_quick_actions_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_lwc_quick_actions_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fac132831e23810772f21b33c5cedd07c50d845b06749f1f8dc4ae6ae10526e1
description: You can open and view an LWC related to quick actions in the Consumer Good Cloud mobile app. LWCs are built using Salesforce SDKs, ensure that you review the LWC offline considerations and limitations that apply to the LWC integration with the CG Cloud mobile app. Use the supported LWC components in the CG Cloud mobile app and desktop app.
products:
  - Consumer Goods
release: "264"
---
# LWC Quick Actions Considerations

You can open and view an LWC related to quick actions in the Consumer Good Cloud mobile app. LWCs are built using Salesforce SDKs, ensure that you review the LWC offline considerations and limitations that apply to the LWC integration with the CG Cloud mobile app. Use the supported LWC components in the CG Cloud mobile app and desktop app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled
            </p>
          </td>

        </tr>
      </tbody>
    </table>

- Navigation: You can open and view an LWC related to quick actions in the mobile app. The mobile app doesn’t let you navigate to other LWCs, or the detail pages of different records and objects, or web pages.
- Accessibility: Accessibility within custom Lightning Web Components (LWC) is not explicitly tested. The development team that implements the custom components is responsible for adhering to accessibility standards.
- Styling and theming considerations:
    - When you create custom LWC, verify that the pagination renders and the pages function seamlessly on different mobile devices and screen sizes.
    - The Quick Actions cockpit card, including the page header, is themed as the mobile app, but the mobile app theme doesn't affect the LWC page theme.
    - The LWC container style uses the existing theme in the Consumer Goods Cloud app. The container theme uses the application background and page header themes. These page header configuration information themes the page header for the container.
        
        - backgroundColor
        - toolbarSeparatorColor
        - standardButtonsBackgroundColor
        - standardButtonsBorderColor
        - standardButtonsFontColor
        - fontColor
        
        The main background and back icon are used from theming. SVG rendering at runtime isn’t supported. When the theming images are SVG, then it falls back to the default image.
- LWCs are built using Salesforce SDKs. As a result, the [LWC offline considerations and limitations](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/considerations_and_limitations.htm) apply to the LWC integration with the CG Cloud mobile app. Review the [components and mobile capabilties](https://help.salesforce.com/s/articleView?id=ind.retail_lwc_supported_components.htm&type=5&language=en_US) that are supported in the CG Cloud mobile app and desktop app.
- Media, external files, and deep links in LWC:
    - Videos that are hosted as static resources don’t load or play in LWC when those are deployed as quick actions. This is a known limitation in LWC.
    - Don't embedded videos from online platform. For example, YouTube.
    - Downloading files within LWC, including from cloud drives, such as, Google Drive isn't supported.
    - Deep links to quick actions isn't currently supported in LWC integration with the CG Cloud mobile app.
- Phone, Email and SMS in LWC: When you click phone, SMS, or email links in the LWC, the respective app (phone, SMS, or default email app) opens. The phone number or email address is pre-populated in the app.
- Unsupported capabilities in LWC:
    - The LWC page doesn't open the debug page with a triple tap, even when the debug mode is turned on.
    - There is no sync indicator on the LWC page.
    - LWC support for Modeler simulator app
    - Custom security pin screen on a LWC page on the mobile app
    - Offline working with LWC

## Development and Troubleshooting Considerations

- Upgrade consideration: You may be required to reconfigure your LWC after upgrading to a future release of Consumer Goods Cloud.
- To use static resources with a custom connected app, enable webscopes. For instructions to enable webscope, see [Static Resource Usage in LWC With Custom Connected App](https://help.salesforce.com/s/articleView?id=002192961&type=1&language=en_US).
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_tip.png)
    
    Tip Switch to default connected app for the Consumer Goods Cloud mobile app to ensure a seamless user experience.
- Developer responsibilities: LWC developers are responsible for managing potential inconsistencies because of ‌differences in device and Salesforce user settings. For example, locale, time zone, language, and date format differences. When creating custom LWCs, developers must check that pagination and pages work well on different phones (form factor) and screen sizes.
- Debugging and error handling:
    - If a transaction cannot be saved, the mobile app shows an error message when the LWC closes.
    - If trace mode is enabled, you can view logs of LWC category in the Log Settings tab of the mobile app.
    - The LWC page doesn't open the debug page with a triple tap, even when the debug mode is turned on.