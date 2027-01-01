---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 421dfc7dc78403aa66a6b699c7f14280888a0c1fd267170f230946061abab55b
title: Add Domains to the Visual Editor Allowlist
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_web_campaign_visual_editor_allowlist.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_visual_editor_allowlist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da2c3c51b235c9e3c984c291393e8b001bd9e57f16c17ceaa3b09fd85e97b6b5
description: You can use the Visual Editor only with website domains that you include on the Allowed Domains list. If you don’t list your domains on the allowlist, you can’t log in to the Visual Editor.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Add Domains to the Visual Editor Allowlist

You can use the Visual Editor only with website domains that you include on the Allowed Domains list. If you don’t list your domains on the allowlist, you can’t log in to the Visual Editor.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20274e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20274e38 ">To add a domain:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20274e38 ">A role with Administrator permissions</td>

          </tr>
        </tbody>
      </table>

Add domains to the Allowed Domains list for each dataset in your account.

1. Select the desired dataset from the Marketing Cloud Personalization menu bar.
2. From the **Channels & Campaigns** section of the main navigation, select **Web > Website Configuration**.
3. On the **Allowed Domains** tab, click **+New Domain**.
4. Enter the domain name of your website, such as northerntrailoutfitters.com.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note Don’t include the HTTPS protocol, wildcards, or slashes in the name.
5. To include all subdomains on the allowlist, set **Include Subdomain** to **true**.
6. Click **Save**.
7. Repeat the process for your other datasets.