---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de8e182da4fd14751f09fc86b5edcada95347e41b848878508132016969f257a
title: Add a Clickjack-Compatible Tab in Account Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_add_clickjack_compatible_tab.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_add_clickjack_compatible_tab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: feed72af6d24f467ff7eadf0a15ed3666578ec2a336da7bb971740a8102fe952
description: If you don’t want to disable clickjack protection, you can create a compatible tab for Account Engagement.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Add a Clickjack-Compatible Tab in Account Engagement

If you don’t want to disable clickjack protection, you can create a compatible tab for Account Engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46955e44">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46955e44 ">To create a tab:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46955e44 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

1. From Setup, enter Tabs in the Quick Find box, then select **Tabs**.
2. In the Visualforce Tabs section, click **New**.
3. From the Visualforce Page dropdown, select **Pardot Compatible With Clickjack**.
4. Enter a name and label for the tab.
5. Choose a tab style.
6. Click **Next**.
7. (Optional) Choose user profiles.
8. Click **Next**.
9. On the Add to Custom Apps page, select **Pardot Classic (pi\_\_ProspectInsight)** only.
10. Save the tab.

The new tab is now visible in the Account Engagement app.