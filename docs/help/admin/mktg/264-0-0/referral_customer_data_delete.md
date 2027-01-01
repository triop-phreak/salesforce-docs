---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c855dcb000aca87bc957594048ebbf0749e05d2f866e09cba7d8b420ac1ddbe
title: Data Deletion for Referral Marketing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_customer_data_delete.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_customer_data_delete.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5abb20f50c874aca1a81f4d92b5424404e5bdcc4655fee3c3a9f27a7fe3340cd
description: Delete the personal data of customers when it’s necessary to comply with data protection and privacy regulations. Determine a plan of action for complying with the regulations that apply to your company.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Data Deletion for Referral Marketing

Delete the personal data of customers when it’s necessary to comply with data protection and privacy regulations. Determine a plan of action for complying with the regulations that apply to your company.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

Many data protection and privacy regulations can require you to delete the personal data of your customers when they request for the deletion or when it’s no longer necessary to keep it. Here are a few regulations that are important to many companies:

- General Data Protection Regulation (GDPR), European Union
- Personal Information Protection Act (PIPA), Japan
- Privacy Act, Australia

If you have customers or users who want the data that you collected on them deleted, review these common requests and the procedures related to them.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4111e90">Common Customer Request</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4111e93">Actions to Consider</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4111e96">Things to Consider</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d4111e90 ">An advocate of a referral program wants all information related to their profile and
            activities to be deleted.</td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d4111e93 ">
            <a href="https://help.salesforce.com/s/articleView?id=xcloud.basics_deleting_records.htm&amp;language=en_US" target="_blank">Delete Records</a>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d4111e96 ">
            <p>Before you delete an advocate’s data, ensure that you delete the Transaction Journal
              records associated with the advocate’s Loyalty Program Member record. You can delete
              Transaction Journal records programmatically only by using developer resources like
              the <a href="https://developer.salesforce.com/docs/atlas.en-us.referral_marketing.meta/referral_marketing/sforce_api_objects_transactionjournal.htm" target="_blank">TransactionJournal SOAP API</a>.</p>
            <p style="margin-bottom:0;">Deleting an advocate’s Loyalty Program Member record also automatically deletes related
              information such as the advocate’s enrolled promotions from the Loyalty Program
              Member Promotion object and issued vouchers from the Voucher object. The contact
              associated with the advocate’s Loyalty Program Member record isn't deleted.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d4111e90 ">A friend referred by an advocate to the brand wants all information related to their
            profile and activities to be deleted.</td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d4111e93 ">
            <a href="https://help.salesforce.com/s/articleView?id=xcloud.basics_deleting_records.htm&amp;language=en_US" target="_blank">Delete Records</a>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d4111e96 ">
            <p>Before you delete a referred friend’s data, ensure that you delete the Transaction Journal
              records associated with the friend’s Contact record. You can only delete Transaction
              Journal records programmatically only by using developer resources such as the <a href="https://developer.salesforce.com/docs/atlas.en-us.referral_marketing.meta/referral_marketing/sforce_api_objects_transactionjournal.htm" target="_blank">TransactionJournal SOAP API</a>.</p>
            <p style="margin-bottom:0;">Deleting a referred friend’s Contact record also automatically deletes related information
              such as the friend’s issued vouchers from the Voucher object. The Referral record
              associated with the friend’s Contact record isn't deleted.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d4111e90 ">Referral Marketing logs or error data that includes public profile data and content. </td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d4111e93 ">
            <a href="https://help.salesforce.com/s/articleView?id=xcloud.code_monitoring_debug_logs.htm&amp;language=en_US" target="_blank">Monitor Debug Logs </a>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d4111e96 ">
            <p style="margin-bottom:0;">Logs don’t contain any personally identifiable information (PII) or referral data.
              Moreover, log data is automatically deleted after 30 days.</p>
          </td>

        </tr>
      </tbody>
    </table>

Deleting files moves them to the Recycle Bin, where the files remain for 15 days before they are automatically deleted permanently. Within 15 days of deleting a file, you can restore the file from the Recycle Bin.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip To learn how to delete data that’s related to advocates and their referred friends in Marketing Cloud Engagement, see [Data Deletion for Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=xcloud.data_deletion_marketing.htm&language=en_US).

#### See Also

- [_Salesforce Help_: Data Deletion: Delete Personal Data](https://help.salesforce.com/s/articleView?id=xcloud.data_deletion.htm&language=en_US)