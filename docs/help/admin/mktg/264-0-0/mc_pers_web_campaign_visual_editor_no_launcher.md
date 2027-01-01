---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1cec13eb5ab3b0b2ce5d831149cb6c384bb07647d4d38156a07ab0c5f5304c22
title: Access the Visual Editor Without the Salesforce Interactions SDK Launcher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_web_campaign_visual_editor_no_launcher.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_visual_editor_no_launcher.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1779526a405c290e1b3a88677d4916e350c56b898a55b0db816c95cfb00e489
description: If your organization doesn’t allow you to download and install Chrome extensions, you can access the Visual Editor by launching it from within Marketing Cloud Personalization.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Access the Visual Editor Without the Salesforce Interactions SDK Launcher

If your organization doesn’t allow you to download and install Chrome extensions, you can access the Visual Editor by launching it from within Marketing Cloud Personalization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70727e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70727e38 ">To configure the Visual Editor:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70727e38 ">A role with Configure Dataset permissions</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)

Note You can use the Visual Editor only with website domains that you include on the Allowed Domains list. If you don’t list your domains on the allowlist, you can’t log in to the Visual Editor.

1. Select the desired dataset from the Marketing Cloud Personalization menu bar.
2. From the **Channels & Campaigns** section of the main navigation, select **Web > Website Configuration**.
3. On the **Allowed Domains** tab, click **+New Domain**.
4. Enter the domain name of your website, such as northerntrailoutfitters.com.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note Don’t include the HTTPS protocol, wildcards, or slashes in the name.
5. To include all subdomains on the allowlist, set **Include Subdomain** to **true**.
6. Click **Save**.
7. Repeat the process for your other datasets.
8. Click the **Install and Launch** tab.
9. Enter the full URL of your website where the Personalization Javascript Beacon is deployed, such as https://www.northerntrailoutfitters.com.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note Be sure to include the HTTPS protocol in the URL.
10. Click **Save**.
11. If your Personalization Javascript Beacon points to multiple websites from a single dataset, click **Add New Site** and add the other website URLs.
12. To launch the Visual Editor, click **Launch**. The Visual Editor opens in a separate tab.

#### See Also

- [Add Domains to the Visual Editor Allowlist](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_visual_editor_allowlist.htm&release=264.0.0&type=5 "You can use the Visual Editor only with website domains that you include on the Allowed Domains list. If you don’t list your domains on the allowlist, you can’t log in to the Visual Editor.")