---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7eebca074346caf5192b902ddbcc9e8c5e16a578a05571b47cc1b8406fc4a12c
title: Add a Send Classification in Marketing Cloud Engagement Business Unit for Promotion Launch Emails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_setup_mc_org_connection_send_classification.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_mc_org_connection_send_classification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8d6d3dc935e58b678903f7eb80c5506f8cbaa9a479a71eeecaa546afae85d9b
description: The journeys that are created in connected Marketing Cloud Engagement business units for active pricing promotions send the promotion launch email to the promotion’s eligible customers. To uniquely classify emails sent for promotions, create Global Promotions Management-specific send classifications in the business unit that you want to connect with Global Promotions Management.
products:
  - Marketing
release: "264"
---
# Add a Send Classification in Marketing Cloud Engagement Business Unit for Promotion Launch Emails

The journeys that are created in connected Marketing Cloud Engagement business units for active pricing promotions send the promotion launch email to the promotion’s eligible customers. To uniquely classify emails sent for promotions, create Global Promotions Management-specific send classifications in the business unit that you want to connect with Global Promotions Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18805e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18805e52 ">To create a send classification:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18805e52 ">Marketing Cloud Administrator role</td>

          </tr>
        </tbody>
      </table>

Before you create a send classification for referral emails in a business unit, ensure that you create at least one delivery profile and sender profile for the business unit. If you don’t create a send classification for referral emails, the referral emails are sent by using the default Commercial send classification.

1. From Setup, in the Quick Find box, enter Send Classification, and then select **Send Classification**.
2. Click **Create**.
3. Enter the details of the send classification.
4. Save your changes.

Keep the name of the send classification handy after you create it. You must enter the name of the send classification when you connect the business unit with Global Promotions Management in the Global Promotions Management org.

#### See Also

- [_Salesforce Help_: Create a Send Classification](https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_send_classification.htm&type=5&language=en_US)