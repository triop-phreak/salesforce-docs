---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2015befa06b307e652ce8ff4863c95bf802defd8fce9da34fcb7124dbd65c25c
title: Connection Methods for Microsoft Exchange (on-prem)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/eac_setup_microsoft_exchange_onprem.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.eac_setup_microsoft_exchange_onprem.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59749cfb8fee26aa0336fd6aa7db385df8c1f75f568b1be08f6ab2f05a1d6d7d
description: Before Einstein Activity Capture can access users’ email and calendar data, connect Salesforce to Microsoft Exchange (on-prem).
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Connection Methods for Microsoft Exchange (on-prem)

Before Einstein Activity Capture can access users’ email and calendar data, connect Salesforce to Microsoft Exchange (on-prem).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Pro Suite</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited </strong>Edition, <strong>Einstein 1 Sales Edition</strong>, and <strong>Agentforce 1 Edition</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales Edition</strong> and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement, which is included with Sales in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- **[Connect Einstein Activity Capture to Microsoft Exchange using User-Level Authentication](https://help.salesforce.com/s/articleView?id=sales.eac_setup_ms_exchange_user_level_connection.htm&release=264.0.0&type=5)**  
    The user-level authentication method is available for Microsoft Exchange on-premises servers and Microsoft Office 365. After users are assigned to Einstein Activity Capture, they’re prompted to connect their Microsoft account to Salesforce.
- **[Connect to Einstein Activity Capture with a Microsoft Exchange Service Account](https://help.salesforce.com/s/articleView?id=sales.aac_setup_service_account_parent.htm&release=264.0.0&type=5)**  
    The service account authentication method is available for Microsoft Exchange on-premises servers. A service account can help you scope authentication to a specific set of users and set up all Einstein Activity Capture users at the same time. The Salesforce admin works with their Exchange admin to create a service account with the impersonation role and give Salesforce access to the service account user’s data. Follow the steps based on the supported server that your company uses.
- **[Preparing to Connect to Einstein Activity Capture with a Microsoft Exchange Service Account](https://help.salesforce.com/s/articleView?id=sales.aac_setup_service_account_prep.htm&release=264.0.0&type=5)**  
    Before you can set up Einstein Activity Capture by using the service account connection method, make sure that you work with your Exchange admin to get things ready on the Microsoft side.
- **[Use a Service Account to Connect an Exchange On-Premises Server to Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_setup_service_account_on_prem.htm&release=264.0.0&type=5)**  
    If your company uses Microsoft Exchange 2019, 2016, or 2013 on-premises, you can connect to Einstein Activity Capture by using a service account. The Salesforce admin works with their Exchange admin to create a service account with the impersonation role and give Salesforce access to the service account user’s data. By using a service account, you can scope authentication to a specific set of users and set up all Einstein Activity Capture users at the same time.
- **[Connect Salesforce to Your Microsoft Exchange Endpoint](https://help.salesforce.com/s/articleView?id=sales.aac_setup_manual_connection.htm&release=264.0.0&type=5)**  
    If your Exchange Web Service (EWS) isn’t exposed externally because the Microsoft Autodiscover setting isn’t on, Einstein Activity Capture or Inbox can’t find your Microsoft Exchange account. Manually connect your Microsoft Exchange endpoint to Salesforce so that your Microsoft Exchange users can benefit from Einstein Activity Capture or Inbox.
- **[Network Connection](https://help.salesforce.com/s/articleView?id=sales.aac_setup_allow_access.htm&release=264.0.0&type=5)**  
    When setting up Einstein Activity Capture with a Microsoft Exchange on-premises server (2019, 2016, or 2013) or Microsoft Office 365, make sure that you allow the necessary network access.