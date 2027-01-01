---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d253c45d8de252f45a5262583d86d525d848eefe758cdea0c0a23eb81b66699e
title: Considerations for Themes and Branding
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/lex_themes_and_branding_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.lex_themes_and_branding_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c7e808ad5f6a127a638c4b534712cfce606adfdb483089bed0ae6f73843ec67
description: Keep these considerations in mind when working with themes and branding.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Considerations for Themes and Branding

Keep these considerations in mind when working with themes and branding.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- Your org can have only one active theme, which applies to the entire org.
- By default, an org uses the built-in Lightning Blue theme or Salesforce Cosmos theme based on when the org was created. See [Salesforce Cosmos Theme and SLDS 2 Availability](https://help.salesforce.com/s/articleView?id=xcloud.customize_ui_enhancedlex.htm&type=5&language=en_US).
- You can create up to 300 custom themes, but you can’t modify or clone the built-in themes provided by Salesforce.
- Themes don’t apply to Salesforce Classic or to native mobile apps.
- Chatter External users see the built-in Lightning Blue theme only.
- Even if you haven’t selected the option to override themes in the App Manager, your app’s brand image and color always override the Lightning Lite and Lightning Blue themes.
- For optimum visibility, we use an accessible version of your brand colors. To use your own colors in links and branded buttons in custom Salesforce Lightning Design System (SLDS) 1 themes, from the edit theme page, select the **Override accessibility brand color** checkbox. You can’t override accessible brand colors in the Global Navigation Divider and status and flow components.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_tip.png)
    
    Tip Selecting the **Override accessibility brand color** checkbox can cause accessibility issues in some areas of the UI, and can make text harder to read.
- When you activate an SLDS 2 theme, you enable SLDS 2 for your org. If you change your active theme from an SLDS 2 theme to an SLDS 1 theme, you disable SLDS 2 for your org.
- Not all Salesforce apps support SLDS 2. If an app or area of Salesforce doesn’t support SLDS 2, it’s displayed with SLDS 1 styling even when SLDS 2 is activated.
- Some features, such as background color, background image, and global header color are unavailable in SLDS 2 themes due to accessibility implications.
- When you add or remove a theme's brand image, the theme can take some time to reflect your changes. To see your updated brand image faster, empty your cache and hard reload your browser.