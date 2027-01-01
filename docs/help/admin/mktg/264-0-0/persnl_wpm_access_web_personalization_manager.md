---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5b756c271ee4be51ee35b4c793662d8c0e40b7776058e88f184099f877758e1
title: Access Web Personalization Manager
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_wpm_access_web_personalization_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_access_web_personalization_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a30fef5244cb754a6061b5ec0ec044dbac78d5ed2b2e23d446a3c1d7ba919b5a
description: Open Web Personalization Manager directly from your website's record page in Data Cloud Setup. If you prefer, you can also open it by adding a query string to your website URL.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Access Web Personalization Manager

Open Web Personalization Manager directly from your website's record page in Data Cloud Setup. If you prefer, you can also open it by adding a query string to your website URL.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33605e37">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33605e37 ">To access Web Personalization Manager</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33605e37 ">Web Personalization Manager user permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)

Note To use Web Personalization Manager on Web SDK enabled websites, Data 360 users need to enable third-party cookies in the browser. For example, see [Allow third-party cookies for a specific site](https://support.google.com/chrome/answer/95647?sjid=1063716194748672551-EU#third_party_temp&zippy=%2Callow-third-party-cookies-for-a-specific-site).

1. In Data Cloud Setup, under Configuration, click **Websites & Mobile Apps**.
2. To open the website record page, click the website.
3. Select the **Personalization** tab.
4. Click **Open Web Personalization Manager**.
    
    Web Personalization Manager opens on your website in a new browser tab. If prompted, enter your Salesforce credentials.

For quick access later, click the arrow next to **Open Web Personalization Manager** and select an option.

- **Copy WPM URL**: Copy the URL and paste it into a browser to open Web Personalization Manager.
- **Copy WPM Bookmarklet**: Copy the bookmarklet script, and then use it to create a bookmarklet. For steps, see [Create a Bookmarklet](https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_access_create_bookmarklet.htm&release=264.0.0&type=5 "To activate Web Personalization Manager on your website without manually adding the string to the URL each time, you can create a browser bookmarklet in Google Chrome.").

**Alternative: Open Web Personalization Manager from Your Website URL**

1. Access your Web SDK-enabled website page.
2. Add the string `?sf_personalization_wpm` at the end of the URL and press return.
    
    If parameters are already present in the URL, add `&sf_personalization_wpm` at the end.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)
    
    Note To access Web Personalization Manager in a sandbox environment, add `sf_personalization_wpm&sf_personalization_wpm_env=prod_sandbox` at the end of the URL.
    
    Example: `https://example.com/?sf_personalization_wpm&sf_personalization_wpm_env=prod_sandbox`
3. In the window that opens, enter your Salesforce credentials. If the log in window doesn't open, disable your browser's popup blocker and click Log In from the resulting prompt.

#### See Also

- [Create a Bookmarklet](https://help.salesforce.com/s/articleView?id=mktg.persnl_wpm_access_create_bookmarklet.htm&release=264.0.0&type=5 "To activate Web Personalization Manager on your website without manually adding the string to the URL each time, you can create a browser bookmarklet in Google Chrome.")
- [Salesforce Personalization and Data 360 Setup](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup.htm&release=264.0.0&type=5 "Salesforce Personalization in Marketing Cloud Next is a Customer 360 application that connects and provides personalized experiences across clouds. To use Salesforce Personalization, define the appropriate permissions, and install and configure Data 360 to work with Personalization data model objects.")
- [_Developers:_ Personalize Web Experiences with the Salesforce Interactions SDK](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-web-experiences.html)