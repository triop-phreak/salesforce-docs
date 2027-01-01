---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e176d13349188b738c5b2c498567ae4f998787ebb17358a8b95159652ae47ead
title: Replace the SDK URL Locally
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_web_campaign_interactions_sdk_launcher_force_sdk_url.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_interactions_sdk_launcher_force_sdk_url.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ecc84059360324c78e8e23ba332f7efeebdcf4e553554e8991dcad8ad11ac5dc
description: If the Server-Side JavaScript beacon is already present on your site, you can change the dataset used on the site in your local browser with the Force SDK URL option. This option is useful if you want to work on a different dataset, for example, to maintain a development or testing dataset and a live production dataset.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Replace the SDK URL Locally

If the Server-Side JavaScript beacon is already present on your site, you can change the dataset used on the site in your local browser with the Force SDK URL option. This option is useful if you want to work on a different dataset, for example, to maintain a development or testing dataset and a live production dataset.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36958e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36958e38 ">To install the SDK:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36958e38 ">A role with Administrator permissions</td>

          </tr>
        </tbody>
      </table>

1. In the Personalization Managed Datasets dropdown list, select the dataset you want to use.
2. In the left navigation, select **Web** > **JavaScript Integration**.
3. On the **Synchronous** tab, copy the value for **src** and append it to https: to create a URL in the format: https://cdn.evgnet.com/beacon/account/dataset/scripts/evergage.min.js
    
    Make note of this URL as you’ll use it later in Step 8.
4. Navigate to your website (for example, northerntrailoutfitters.com).
5. Click the **Salesforce Interactions SDK Launcher Extension**.
6. Enter the account and dataset (for example, account = training and dataset = nto).
7. On the **Advanced** dropdown at the bottom of the browser extension window, turn on **Force SDK URL**.
8. Add the SDK URL that you created in Step 3 (For example, https://cdn.evgnet.com/beacon/training/nto/scripts/evergage.min.js).
9. Refresh the page.
10. Click **Salesforce Interactions SDK Extension**.
11. Confirm that a green check appears next to Detected Beacon and that the correct account and dataset appear in the designated fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note Due to cached browser data, you might need to refresh the page several times to see the new settings.