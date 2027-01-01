---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bfdf6b18276160609efd05c2315e978bbe318c9287b28ede35595b81be00918
title: Data Retention Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_retention_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_retention_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5afd03c2df20d7c2f36f6eb79cf5dc48c067cbd9c602fe04e27fed2f4b0e632
description: Create data retention policies with the Data Retention feature. Using Heroku for data processing and storage, these policies automate how PII is stored, retained, and anonymized in Salesforce.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Data Retention Policies

Create data retention policies with the Data Retention feature. Using Heroku for data processing and storage, these policies automate how PII is stored, retained, and anonymized in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2421e52">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2421e52 ">To retain customer information using Heroku:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2421e52 ">ModifyAllData and PrivacyCenter</td>

        </tr>
      </tbody>
    </table>

Sometimes you have customer data that you don’t want to lose but also don’t want your users to access. For example, some customer information has no explicit user consent to access because the information was collected before certain privacy regulations were introduced. Other times, you want to improve your storage and performance limits by removing old or unimportant information. In both cases, the Retention Policy function allows you to store data out of production in a space that is inaccessible to other users.

Alternatively, you can obfuscate, or mask, data within your storage to reduce the risk of identification or enable aggregate data usage in scientific, business, or data collection contexts. Masking only impacts the data in the original Salesforce org. Privacy Center offers two levels of masking, depending on the sensitivity of your data:

1. Anonymization: Replace sensitive data with a random 5-character alphanumeric string (Example: Blake becomes Xyz42)
2. Pseudonymization: Replace sensitive data with similarly mapped words from a list of Salesforce-provided libraries (Example: Kelsey becomes Zachary)

While both methods enhance data privacy, you can work with your legal team to determine the obfuscation level that’s right for you.

With either method, you can only mask mutable fields. For example, customer names can be anonymized or pseudonymized, but important dates, customer identification methods, and field owners can’t be modified. We also recommend not masking usernames to keep from locking users out of their accounts.

Privacy Center doesn’t deactivate any automation, including triggers, validation rules, and workflows. Admins can manually disable automation. Alternatively, you can use rule logic to avoid running the triggers, validation rules, or workflows depending on a specific profile or user.