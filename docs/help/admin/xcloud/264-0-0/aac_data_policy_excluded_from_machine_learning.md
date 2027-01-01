---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1d1f13413b8141a0975a6459439fd252b9ea9ca63b905c5f02184af7dc7d170
title: Exclude People’s Personal Data from Modeling and Data Enrichment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aac_data_policy_excluded_from_machine_learning.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aac_data_policy_excluded_from_machine_learning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c86fe0e6405eb2626a1a6b5623f24fb28f7d6258f80fb1649f1ef59ed254f920
description: If you use Einstein Activity Capture, Salesforce Inbox, or Einstein Automated Contacts, it’s easy to honor your customers’ requests to exclude their personal data from factoring into machine learning models. You also exclude personal data from being used by Salesforce features, such as Einstein Automated Contacts and Recommended Connections.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Exclude People’s Personal Data from Modeling and Data Enrichment

If you use Einstein Activity Capture, Salesforce Inbox, or Einstein Automated Contacts, it’s easy to honor your customers’ requests to exclude their personal data from factoring into machine learning models. You also exclude personal data from being used by Salesforce features, such as Einstein Automated Contacts and Recommended Connections.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard, which is available in Sales Cloud in <strong>Starter</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud Einstein, which is available in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Enterprise</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Inbox in Sales Cloud, which is included in <strong>Starter</strong>, <strong>Performance</strong> and <strong>Unlimited</strong> Editions and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Inbox is also available for an extra cost in Service Cloud and Lightning Platform.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement in Sales Cloud, which is included in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service Cloud and Lightning Platform.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8045e112">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8045e112 ">To Exclude Data</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8045e112 ">Customize Application OR Modify All Data</td>
          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-data_protection_and_privacy-264-0-0-production-enus/c4d0002c-0360-4ae7-9bcd-cb52133a029e/images/icon_important.png)

Important Keep in mind that these steps remove enriched data. But standard profile data still appears from Salesforce. For example, when you use Salesforce Inbox, profile data from Salesforce still appears.

1. From Setup, enter Data Policies in the Quick Find box, then select **Excluded from Machine Learning** under Data Policies.
2. Add the email addresses of the people to exclude
3. Click **Exclude** and confirm your selection.
4. We process the request after seven days and it can take up a month to complete. Check the status of your exclusions from the Excluded from Machine Learning page.