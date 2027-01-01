---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac603d065343655379dd905a17146c75845d755d208c0dfc10797cbc5fe529d4
title: Clone a Web Campaign Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_web_campaign_template_clone.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_web_campaign_template_clone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24868e34a0121e9ecf3b07cdba150a1ca6e50477fded0e64cf0655e4c6e863b5
description: Your Marketing Cloud Personalization account includes a set of built-in global templates that your developer can clone to create custom web campaign templates. Each template provides a structure for delivering personalized experiences and activation campaigns to your website users. You can also clone your custom templates to create additional templates.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Clone a Web Campaign Template

Your Marketing Cloud Personalization account includes a set of built-in global templates that your developer can clone to create custom web campaign templates. Each template provides a structure for delivering personalized experiences and activation campaigns to your website users. You can also clone your custom templates to create additional templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d86800e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86800e38 ">To clone a template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86800e38 ">A role with Template &gt; Create/Edit permissions</td>

          </tr>
        </tbody>
      </table>

1. Navigate to your website that has the template you want to clone.
2. Click the **Extensions** icon in your browser’s toolbar and select **Salesforce Interactions SDK Launcher**.
3. Enter your login credentials.
4. Turn on the **Visual Editor** option.
5. From the Visual Editor hexagon tiles, select **Templates > View List**.
6. On the **Templates** tab, search for and locate the custom template you want to clone.
7. Click the **Clone** icon.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note To clone a built-in template, click the **Global Templates** tab and then click **Clone Global Template**. Alternatively, rather than use the Visual Editor to select a template, you can select **Web > Web Templates** from the **Campaigns & Campaigns** section of the main navigation in Marketing Cloud Personalization and click **Clone**.
8. The template opens in the template editor with the original template name preceded by \[CLONE\].
9. Click the name and edit it as necessary.
10. Click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note The template remains in a draft state until you click **Publish**.
11. Make any necessary modifications, and click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note Personalization stores all cloned templates on the **Templates** tab.
12. When you’re done modifying the template, click **Publish**.
13. Click **Close** or **Save & Close**.
14. Use the template to create a web campaign.