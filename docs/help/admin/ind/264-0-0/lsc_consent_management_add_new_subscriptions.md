---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 000924906b402f50cc8cac02f0921d598e6596d3463500380b2cc9fe112ffdd7
title: Add a Subscription to the Consent Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_consent_management_add_new_subscriptions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_add_new_subscriptions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c0cb8caacb3f5fe921bb1ba4a02f0cd057ac94c1e1acc2a523a80910fe119f8
description: Create a Communication Subscription record to give healthcare professionals add new subscription topics to choose from on the Consent page on the Life Sciences Cloud for Customer Engagement app.
products:
  - Life Sciences
release: "264"
---
# Add a Subscription to the Consent Page

Create a Communication Subscription record to give healthcare professionals add new subscription topics to choose from on the Consent page on the Life Sciences Cloud for Customer Engagement app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d226079e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d226079e66 ">To configure Consent Management features and objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d226079e66 ">Life Sciences Commercial Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d226079e66 ">To create or update a communication subscription:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d226079e66 ">
              <p style="margin-bottom:0;">Life Sciences Field Sales Representative</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note

A subscription is listed on the Consent page only if it’s associated with an active engagement channel. See [Add a Channel to a Subscription](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_add_channels.htm&release=264.0.0&type=5 "Define the channel types, such as email, SMS, or direct mail, that a healthcare professional can select as their primary mode of communication.").

1. From the App Launcher, find and select **Communication Subscriptions**.
2. Click **New**.
3. Enter the name for the subscription.
4. Select a data use purpose.
    
    If no records exist, create a data use purpose record to link a Life Sciences marketable product to a communication subscription. This link helps you manage and organize consents for specific products
5. In the Filter Attribute List field, enter comma-separated attributes to limit the subscription to a particular audience.
    
    Match these attributes to a value in Setup. For example, if Country is a filtering value in Setup, enter country names as attributes. Subscriptions then appear only for those countries. If the field is empty, subscriptions appear for all accounts.
6. Save your changes.

#### See Also

- [Create a Data Use Purpose Record](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management_create_data_use_purpose.htm&release=264.0.0&type=5 "Associate a Life Sciences Marketable Product to a Communication Subscription by creating a Data Use Purpose record to manage and organize consents for specific products.")