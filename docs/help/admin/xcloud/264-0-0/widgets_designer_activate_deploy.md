---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 609accc33ceac7a5b9bb7296d62dd0498f1e5076946218d2607dde93de51eca0
title: Activate and Embed Loyalty Management Widgets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/widgets_designer_activate_deploy.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.widgets_designer_activate_deploy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1303668610052e21561ea93808e16ae85539cd49d38ac2b3ca84e522e0d052a7
description: Embed member engagement widgets on Experience Cloud site pages or on external portals. After you customize your widget and test it in preview, activate the widget, and embed it.
products:
  - Loyalty Management
release: "264"
---
# Activate and Embed Loyalty Management Widgets

Embed member engagement widgets on Experience Cloud site pages or on external portals. After you customize your widget and test it in preview, activate the widget, and embed it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34607e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34607e66 ">To activate or download member engagement widgets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34607e66 ">Loyalty Management permission set</td>

          </tr>
        </tbody>
      </table>

## Activate the Widget

1. On the Loyalty Program tab in Loyalty Management, select the program that contains the widget.
2. Open the **Setup** subtab.
3. From the Loyalty Program Widgets related list, click the widget.
    
    The widget opens in Loyalty Widget Designer.
4. Click **Activate**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note An active widget can't be edited. Deactivate it before making changes.

## Embed the Widget on Experience Cloud Sites

You can embed widgets on Experience Cloud sites as Flexcards. See [Add a Standard FlexCard Component to an Experience Cloud Page](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_flexcard_to_an_experience_page.htm&language=en_US&type=5).

## Embed the Widget on External Sites by Using Lightning Out 2.0

1. Open the widget in Loyalty Widget Designer.
2. Click **Embed**.
    
    A window that contains HTML code required to embed the widget appears.
3. Add the code to your external portals.
4. For each external site on which you embed the widget, complete these setup tasks.
    1. [Configure security-related and administrative settings](https://help.salesforce.com/s/articleView?id=platform.lightning_out_prepare.htm&type=5&language=en_US).
    2. [Set up authentication for Lightning Out 2.0](https://help.salesforce.com/s/articleView?id=platform.lightning_out_auth.htm&type=5&language=en_US).

## Embed the Widget on External Sites by Using OmniOut

1. Open the widget in Loyalty Widget Designer.
2. Click **Download**.
    
    A zip file is downloaded to your local system. The zip file contains files that you require to embed the widget on external portals by using OmniOut.
3. Embed the widget on external portals. See [OmniOut](https://help.salesforce.com/s/articleView?id=xcloud.os_omniout.htm&language=en_US&type=5).

Watch this video to understand how you can embed widgets on Experience Cloud sites and external websites.

If you aren’t able to watch the video in full screen, open the video on a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/resources-global/_corporate/images/play_btn.png) Embed Loyalty Engagement Widgets](https://salesforce.vidyard.com/watch/mLa4EzCT7E8XFgpePYeYdp).