---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 291348af925b4080ea7fd785fc68e8fedcdce0bf2d177c5b8309893738adc2b7
title: Get Your Org Status and Upcoming Maintenance Dates with My Domain
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/domain_name_get_system_info.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.domain_name_get_system_info.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c85597ad0ee23a60148ed91ce32f570d9b2f6bd21a95f6044c3f270303cec7e
description: Get information about system performance and availability from trust.salesforce.com. This trust page reports status information based on your Salesforce instance. If you don’t know your instance, use your My Domain name to look it up.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Get Your Org Status and Upcoming Maintenance Dates with My Domain

Get information about system performance and availability from trust.salesforce.com. This trust page reports status information based on your Salesforce instance. If you don’t know your instance, use your My Domain name to look it up.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and<strong> Developer</strong> Editions</td></tr></tbody></table>

1. Go to [Trust Status](https://status.salesforce.com/).
    
    The Status page shows any current incidents and provides quick access to recently viewed instances.
2. To view information for your instance, enter your My Domain name in the search bar.
    
    Don’t enter your complete login URL. You can get your My Domain name from the My Domain Setup page or via the subdomain for your My Domain login URL. For example, if your org’s My Domain login URL is https://example.my.salesforce.com, enter example.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_tip.png)
    
    Tip If you don’t want to use your My Domain name, you can find your instance on the Company Information Setup page. From Setup, in the Quick Find box, enter Company Information, and then select **Company Information**. The Instance field contains your Salesforce instance.
3. Under My Domains, select your instance.
    
    ![The Current Status tab of the AP17 instance.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/trust_status_default.png)
    
    The Current Status (1) displays by default. In the Instance Details section (2), you can find your current version, region, and maintenance window. To subscribe to updates, click **Subscribe** (3). For more information on subscriptions, see the [Trust Status Notification Guide](https://trust1-public.s3.amazonaws.com/notifiction_guide/en/TrustNotificationGuide.pdf).
    
    Here are the possible color indicators for your status.
    
    - Green (Available): This instance is available and fully functional.
    - Blue (Informational): Used to display information about the instance that’s unrelated to a performance issue or service disruption.
    - Purple (Maintenance): This instance is in maintenance. An informational message indicates your ability to access the instance during the maintenance.
    - Yellow (Service Degradation): The instance is accessible, but some functionality is unavailable or the service is running with significant latency. To get more information, click the incident number.
    - Red (Service Disruption): The instance is inaccessible to customers. To get more information, click the incident number.
4. To get a historical view of your status, click **History**.
    
    ![The History tab of the AP17 instance.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/trust_status_history.png)
    
    Optionally, you can select a range and enter a date around which to center the range. For example, to view your history from August 29, 2022 to September 4, 2022, select **7Days**, and then select September 1, 2022 as the date.
5. To view maintenance events, click **Maintenance**.
    
    ![The Maintanence tab of the AP17 instance.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/trust_status_maintenance.png)
    
    After you click **Maintenance** (1), you can view 12 months of future maintenance events. If maintenance events occurred within the past 33 days, a link with a count is available at the top of the list (2). To display those events in the table, click **PAST 33 DAYS (#)**. In this example, AP17 is scheduled to get the Winter ’23 Major Release on October 15 (3). For more details on a maintenance event, click the ID number.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note The Instance Details section includes your standard maintenance window in the UTC time zone. The date and time for maintenance events are in the user’s time zone, as detected by the browser.

#### See Also

- [My Domain](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_overview.htm&release=264.0.0&type=5 "Showcase your company’s brand with a customer-specific subdomain name in your Salesforce org URLs. With My Domain, you can include your company name in your URLs, for example, https://mycompany.my.salesforce.com. With these org-specific URLs, you can set up a custom login page, set a custom login policy, offer single sign-on, and allow users to log in with a social account. My Domain also allows you to work in multiple Salesforce orgs in the same browser at the same time.")