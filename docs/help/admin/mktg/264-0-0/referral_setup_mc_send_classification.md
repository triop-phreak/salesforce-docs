---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ecb6449793d76efbefc5b74e70e5a7c3444147a31a20e020a122ec32a6fac48
title: Add Send Classifications for Referral Marketing Emails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_setup_mc_send_classification.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_setup_mc_send_classification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d95c0c0215a3dab8306bfaeed6d7c8f4ed8dc94b7ffc65c88bf824f5c5b1d30e
description: Send emails to advocates and their referred friends using journeys in connected Marketing Cloud Engagement business units for active referral promotions. To uniquely classify emails sent for referral promotion, create Referral Marketing-specific send classifications in the business units that you want to connect with Referral Marketing.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Add Send Classifications for Referral Marketing Emails

Send emails to advocates and their referred friends using journeys in connected Marketing Cloud Engagement business units for active referral promotions. To uniquely classify emails sent for referral promotion, create Referral Marketing-specific send classifications in the business units that you want to connect with Referral Marketing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud Engagement</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23247e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23247e54 ">To create a send classification:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23247e54 ">Marketing Cloud Administrator role</td>

          </tr>
        </tbody>
      </table>

Before you create a send classification for referral emails in a business unit, ensure that you create at least one delivery profile and one sender profile for the business unit. If you don’t create a send classification for referral emails, the referral emails are sent by using the default Commercial send classification.

1. From Setup, in the Quick Find box, enter Send Classification, and then select **Send Classification**.
2. Click **Create**.
3. Enter the details of the send classification.
4. Save your changes.

Keep the name of the send classification that you created handy. You must enter the name of the send classification when you connect the business unit with Referral Marketing in the Referral Marketing org.

#### See Also

- [_Salesforce Help_: Send Classifications for Marketing Cloud Engagement Email](https://help.salesforce.com/s/articleView?id=mktg.mc_es_send_classifications.htm&language=en_US)