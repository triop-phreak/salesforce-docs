---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9ef9a44dbb1ff067e60d3b7726365540c6a6f431acd4e2fa5cdb75e97bc7354
title: Install the Salesforce Interactions SDK Launcher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_web_campaign_interactions_sdk_launcher.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_interactions_sdk_launcher.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 024b6aae1f8e017be47daa5dc772f644bfd651e093ff8e0a02d231f2501b953a
description: Install the Salesforce Interactions SDK Launcher, a Google Chrome browser extension, which includes the Visual Editor. You use the Visual Editor to add personalization features to your website. Using web campaign templates, you can create personalization campaigns targeted to specific groups, individual users, or events.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Install the Salesforce Interactions SDK Launcher

Install the Salesforce Interactions SDK Launcher, a Google Chrome browser extension, which includes the Visual Editor. You use the Visual Editor to add personalization features to your website. Using web campaign templates, you can create personalization campaigns targeted to specific groups, individual users, or events.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13132e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13132e38 ">To install the SDK:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13132e38 ">A role with Administrator permissions</td>

          </tr>
        </tbody>
      </table>

The Salesforce Interactions SDK Launcher supports only the UTF-8 charset.

Remove any previously installed Evergage extensions, such as the Evergage Visual Editor and Evergage Launcher, before installing the SDK Launcher.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)

Note You currently can’t use the Visual Editor and Google Tag Manager (GTM) simultaneously. GTM interferes with the Visual Editor by overwriting button functionality and causing refreshes. We’re investigating a workaround. If you encounter issues, check to see if you have GTM installed. If so, contact Google's GTM support team for help with disabling it.

1. Open Google Chrome and navigate to chrome://extensions/.
2. Navigate to the [Salesforce Interactions SDK Launcher Chrome store page](https://chromewebstore.google.com/detail/salesforce-interactions-s/mhmpepeohaddbhkhecaldflljggicedf?hl=en).
3. Click **Add to Chrome**.
4. From the popup dialog that appears, click **Add extension**.
5. Log in to Marketing Cloud Personalization.
6. Click the avatar icon at the top right and select **Manage Datasets** from the menu that appears.
7. Click **+Dataset**.
8. Enter a unique identifier, such as “sfsdk,” in the **ID** field.
9. Enter a display name in the **Name** field, such as “Salesforce Interactions SDK Launcher.”
10. Click **OK**.
11. Navigate to your website.
12. Click the **Extensions** icon in your browser’s toolbar and select **Salesforce Interactions SDK Launcher**.
13. “Interaction Studio & Salesforce CDP” appears in the **Product Type** dropdown. If it doesn’t, select it.
14. The dialog displays the following information for your website:
    
     
    | Setting | Description |
    | --- | --- |
    | **Detected Beacon** | A green check indicates that the Marketing Cloud Personalization JavaScript Beacon is installed. The associated account, associated dataset, and beacon version appear below it. |
    | **Account** | The name of the account associated with the installed Personalization JavaScript Beacon. You can find the account name by accessing Gears from the Marketing Cloud Personalization UI and reviewing the URL. For example, if the Gears URL is [https://demo.us-1.evergage.com](https://demo.us-1.evergage.com), then the account name is demo. |
    | **Dataset** | The name of the dataset associated with the installed Personalization JavaScript Beacon. You can have only one dataset for your account, or you can have multiple datasets. For example, you can have a dataset for different sites that are based on brand or geography. You can also have datasets for staging and production. |
15. If there’s an orange X next to **Detected Beacon**, the Personalization JavaScript Beacon isn’t installed. To install it, follow these steps:
    1. Enter the account name in the **Account** field.
    2. Enter the name of the dataset in the **Dataset** field.
    3. Turn on the **Inject SDK** option.
    4. Refresh the page.
    5. Click the **Extensions** icon in your browser’s toolbar and select **Salesforce Interactions SDK Launcher**.
    6. Confirm that a green check appears next to **Detected Beacon**, the correct account and dataset appear in the applicable fields, and the orange **Injected** indicator appears beside the beacon version.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
        
        Note Cached data can cause issues in your browser. If you don’t see the updated settings, try refreshing the page a few times. If problems persist with beacon detection or SDK injection, try uninstalling and reinstalling the Salesforce Interactions SDK Launcher.
16. Turn on the **Visual Editor** option.
17. List your website domains on the allowlist. For more information, see [Add Domains to the Visual Editor Allowlist.](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_visual_editor_allowlist.htm&release=264.0.0&type=5 "You can use the Visual Editor only with website domains that you include on the Allowed Domains list. If you don’t list your domains on the allowlist, you can’t log in to the Visual Editor.")
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note You can use the Visual Editor only with website domains on the Allowed Domains list. Otherwise, you can’t log in to the Visual Editor.

#### See Also

- [Add Domains to the Visual Editor Allowlist](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_visual_editor_allowlist.htm&release=264.0.0&type=5 "You can use the Visual Editor only with website domains that you include on the Allowed Domains list. If you don’t list your domains on the allowlist, you can’t log in to the Visual Editor.")