---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d11916fad9177cbe20c9151540bb18de8eeda718486918ee3b7ec211b7d99394
title: Salesforce Mobile App Considerations for Tablets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_ipad_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_ipad_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 499aba9eafc6e38b1bdaedcc006cf1941a060de5010a3b7b6f9d21c59e0692a5
description: Learn about the layout and special considerations for using the Salesforce mobile app on tablets.
products:
  - Mobile App Mobile App Mobile App
  - Cross Cloud Cross Cloud Cross Cloud
release: "264"
---
# Salesforce Mobile App Considerations for Tablets

Learn about the layout and special considerations for using the Salesforce mobile app on tablets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for the Salesforce mobile app available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup available in Salesforce Classic in: all editions except <strong>Database.com</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup available in Lightning Experience in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Lightning on Tablet

The full-width Lightning on tablet experience is performance-tuned for tablet users. It supports Lightning apps, navigation, record pages, rotation between portrait and landscape modes, and design time previews in Lightning App Builder. The new tablet experience runs on all currently supported iPad models and many Android tablet models.

In Winter ’22, the full-width tablet experience became the default tablet experience for _new_ organizations. As of Spring ‘23, all organizations default to Lightning on tablet.

The key features include

- Lightning Apps that were previously built and activated for mobile phones are instantly useable in this experience.
    - Lightning app pages and record pages that are activated for mobile phones work seamlessly on tablet. Lightning on Tablet also respects component visibility rules for the phone form factor.
    - Mobile-specific components were tested and confirmed working in the new tablet experience.
- Lighting App Builder has been enhanced with support for tablets.
    - Preview record and app page layouts using Tablet (Landscape) or Tablet (Portrait) mode.
    - Analyze your app’s performance using the new tablet-specific guidance built into the Page Analysis tool
- Rotation between landscape and portrait mode is supported on both iPad and Android tablets and page layouts are automatically adjusted.

![A side by side view of Lightning on tablet: full-width on an iPad in landscape and portrait modes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/salesforce_app/images/salesforce_app_full_tablet.png)

## Custom Component Considerations for Lightning on Tablet

- If you have custom components on mobile, it’s recommended that you test them on tablets to verify layout and functionality.
- For custom Lightning web components logic, import **FORM\_FACTOR** from ‘@salesforce/client/formFactor’ and check against **MEDIUM** to test if the component is rendering on a tablet.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app-264-0-0-production-enus/d972faf6-b768-4321-bd04-1fbdb8ea2ef4/images/icon_warning.png)
    
    Warning **MEDIUM** form-factor for components isn’t officially supported, but logic checks against **MEDIUM** form-factor to change behavior for tablet can work. If a custom page or component is activated on **SMALL** form-factor (phone), it renders on tablet (**MEDIUM**) by default.
- For custom Aura components logic, if you want to add special logic for tablet, use:
    
    ```
    $A.get(“$Browser”).isTablet
    ```
    
    For mobile use cases, use:
    
    ```
    !$A.get(“$Browser”).isDesktop
    ```

## Known Component Issues

- Surveys components don’t render correctly on the tablet and aren’t certain to be supported on mobile in the future.
- Task List View component doesn’t function properly on the tablet. To work around this issue, use Task Home instead.
- Some Commerce Cloud components such as campaignTileList don’t render correctly on the tablet and aren’t certain to be supported on mobile in the future.

Have you tried the new Lightnight on tablet experience? Send feedback to tablet-feedback@salesforce.com.

## Lightning Experience on iPad Safari

As of Summer ’20, the mobile website experience isn’t supported.

If you have iPad users, Lightning Experience on iPad Safari is another way to use Salesforce on the go. To get started, check out [Technical Requirements for Tablets](https://help.salesforce.com/s/articleView?id=xcloud.lex_ipad_browser.htm&type=5&language=en_US). You can also learn more about iPadOS and how it affects Salesforce in the knowledge article, [Salesforce on the New iPadOS Operating System](https://help.salesforce.com/articleView?id=000350831&language=en_US&type=1&mode=1).