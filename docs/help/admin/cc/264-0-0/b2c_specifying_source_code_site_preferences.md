---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5cd573e78b34cab91f812b4b228870d6e1c8d065b53cbce09a76fa99242f3fde
title: Specify Source Code Site Preferences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_specifying_source_code_site_preferences.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_specifying_source_code_site_preferences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 876c46d7f8afa6823e51540568aa6b464de522d8348bae173e003ef8222e05bf
description: Merchants use source codes to track customer activity and the source of incoming visits to a storefront. Salesforce B2C Commerce source-code groups let you use this information to manage items such as customer redirects, price books, and campaigns. Specify how you want B2C Commerce to handle source codes via site preferences.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Specify Source Code Site Preferences

Merchants use source codes to track customer activity and the source of incoming visits to a storefront. Salesforce B2C Commerce source-code groups let you use this information to manage items such as customer redirects, price books, and campaigns. Specify how you want B2C Commerce to handle source codes via site preferences.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Site Preferences** | **Source Code Preferences**.
2. On the Source Code Preferences page, define defaults for handling source code preferences. For example, specify cookie duration, a standard redirect URL, and defaults for active and inactive redirects. Specify the following settings: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <td style="vertical-align:top;" headers="d71571e72-option" id="d71571e76">URL Parameter Name</td>

            <td style="vertical-align:top;" headers="d71571e72-desc d71571e76">The name of the source-code parameter on the URL query string.</td>

          </tr>
          <tr class="">
            <td style="vertical-align:top;" headers="d71571e72-option" id="d71571e85">Cookie Duration in Days</td>

            <td style="vertical-align:top;" headers="d71571e72-desc d71571e85">The number of days to keep the source code in a user's session, from 0 to 999. A cookie duration that you specify for a specific source-code group overrides this value.</td>

          </tr>
          <tr class="">
            <td style="vertical-align:top;" headers="d71571e72-option" id="d71571e94">Standard Redirect URL</td>

            <td style="vertical-align:top;" headers="d71571e72-desc d71571e94">Used for redirect handling, this parameter appears on the Codes tab of the
              source-code group, with the specified source-code specification appended.
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> You also specify this URL in the SEO section, where you map this URL
                    to the actual redirect URL.</div>
                </div>
              </div>
              See the following example.
            </td>

          </tr>
          <tr class="">
            <td style="vertical-align:top;" headers="d71571e72-option" id="d71571e106">Active and Inactive Redirect Defaults</td>

            <td style="vertical-align:top;" headers="d71571e72-desc d71571e106">
              <p>Valid values are:</p>
              <ul>
                <li>
                  <p>Homepage: URL for the home page</p>
                </li>

                <li>
                  <p>Category: Category ID</p>
                </li>

                <li>
                  <p>URL: Specific URL</p>
                </li>

              </ul>

            </td>

          </tr>
        </tbody></table>
    
    Standard Redirect URL example
    
    Enter www.garden.com in this field, and select **Default** for the redirect of the GARDEN source-code group. If you enter this value, this URL appears on the Codes page for the GARDEN source-code group. The URL appears in the Redirect URL field for all source-code specifications within that source-code group, with their individual source-code specification appended:
    
     
    | Source-Code Specification | Redirect URL |
    | --- | --- |
    | GARDENSPR | www.garden.com?src=GARDENSPR |
    | GARDEN | www.garden.com?src=GARDEN |
3. To redirect customers by using the _default_ URL, go to **Merchant Tools** | **site** | **Site Preferences** | **Storefront URL Preferences**, and then turn on **Enable Storefront URLs**.
4. (Optional) To define URL rules, go to **Merchant Tools** | **site** | **SEO & Discoverability** | **URL Rules**.
5. (Optional) To specify URL redirects, go to **Merchant Tools** | **site** | **SEO & Discoverability** | **URL Redirects**.

#### See Also

- [Define Source Code Groups for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_defining_source_code_groups.htm&release=264.0.0&type=5 "Create and configure a source code group in Business Manager, either manually or by import. Set the group's ID, validity dates, and cookie duration, then add the source-code specifications, redirects, and price books it controls.")