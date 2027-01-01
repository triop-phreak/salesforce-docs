---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ee6745be776bb89eb359dda83cec49fa4ba92cafb3b5591ddf031bd8a34036e
title: Configure the Identity System for the Salesforce Interactions SDK
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_identity_web_sdk_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_identity_web_sdk_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f789f23b05a33b4f7c1c24d5fba729a3c0e46b8d06332d2758dbc64f9663444d
description: Set up the identity system for the Marketing Cloud Personalization module of the Salesforce Interactions SDK.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Configure the Identity System for the Salesforce Interactions SDK

Set up the identity system for the Marketing Cloud Personalization module of the Salesforce Interactions SDK.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70569e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70569e38 ">To configure the identity system:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70569e38 ">A role with Administrator permissions</td>

          </tr>
        </tbody>
      </table>

1. From the main navigation, select **Settings** | **General Setup**.
2. Expand **Advanced Options**.
3. From the **Select the Identity attribute to use as the WebSDK Identity** dropdown, select the identity attribute.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note If you have active campaigns, changing this setting can impact the content that appears for those campaigns.
4. Click **Save**.

#### See Also

- [_Developer Documentation_: Marketing Cloud Personalization Web Integration](https://developer.salesforce.com/docs/marketing/personalization/guide/web-integration.html)