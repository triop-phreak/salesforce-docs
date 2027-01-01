---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 609827e60178ac5c190ae96039e3d7f652a5f92e89aae45e8a162e32033b9853
title: Add the Engagement History Custom Lightning Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_engagement_history_custom_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_engagement_history_custom_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e1657a822f11f6d0021a8b8a9e7e25a65362d80dad74411b7488d1ceb04db64
description: Add the Engagement History Custom Lightning component to your lead, contact, and person account records to show how people interact with your marketing assets. This component comes with your Account Engagement AppExchange package.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Add the Engagement History Custom Lightning Component

Add the Engagement History Custom Lightning component to your lead, contact, and person account records to show how people interact with your marketing assets. This component comes with your Account Engagement AppExchange package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>,
                <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with <span>any
                  Account Engagement Edition</span>
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30951e77">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30951e77 ">To view Engagement History metrics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30951e77 ">
              <p>Account Engagement User, CRM User, Sales Cloud User, OR Service Cloud User
                permission set</p>
              <p>AND</p>
              <p>Account Engagement Package permission set</p>
              <p>AND
              </p>
              <p style="margin-bottom:0;">Marketing User checkbox selected on the user record</p>
            </td>

          </tr>
        </tbody>
      </table>

**What’s Included?**

- Engagement activities from all asset types that originate in Account Engagement
- Some automated email activities, depending on where the related list is
- Localization based on your business unit locale setting (or based on Salesforce, when User Sync is enabled)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note

This component doesn’t show filtered visitor activity or activity associated with archived prospects.

1. From Setup, in the Quick Find box, enter Lightning App Builder, and then select **Lightning App Builder**.
2. Select the Lead or Contact page that you want to work with, and click **Edit**.
3. In the Components list, enter Engagement History, and then select **Engagement History**.
4. Drag the **Engagement History** component where you want it to appear in the page layout.
5. Save your work.
6. To manage assignment details, click **Activation**.

- **[Engagement History Custom Lightning Component Activity Glossary](https://help.salesforce.com/s/articleView?id=mktg.pardot_engagement_history_glossary.htm&release=264.0.0&type=5)**  
    These prospect activities appear in the Engagement History Custom Lightning component. The component doesn’t show activities for archived prospects.

#### See Also

- [_Knowledge Article_: Engagement History Lightning Component Displays Error](https://help.salesforce.com/s/articleView?id=000383548&type=1&language=en_US)