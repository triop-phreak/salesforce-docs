---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b544f7af821b115c9b8aad00c3dc14b4e776cc91b904ec722e1307d5e86327a8
title: Navigation Links in Additional Message
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_app_alerts_navigation_links.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_navigation_links.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af060ab35ac8af16bcccfa069a496e8e662f50355259dbb0c62e976213cf25db
description: "The message and notificationActions sections of the Additional Message field support navigation links that allow users to interact with records, tabs, and external platforms directly from an alert. Navigation links use URL-based actions that are categorized into three distinct types: Internal application navigation, External website navigation, and External application navigation."
products:
  - Life Sciences
release: "264"
---
# Navigation Links in Additional Message

The message and notificationActions sections of the Additional Message field support navigation links that allow users to interact with records, tabs, and external platforms directly from an alert. Navigation links use URL-based actions that are categorized into three distinct types: Internal application navigation, External website navigation, and External application navigation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important Starting with the Spring ’26 release, the Additional Message field supports a new deep-link URL format for internal navigation links that follows the Lightning navigation URL pattern. The deep-link format used in Winter ’26 is no longer supported. Update any existing Additional Message JSON configurations to use the new format.

## Internal Application Navigation: Life Sciences Cloud Records, Pages, and Tabs

Directs users to existing records, new record creation pages, or specific tabs within the Life Sciences Commercial app using deep links. Internal navigation uses Life Sciences Cloud mobile deep links that follow the Lightning navigation URL pattern.

- General structure:
    
    ```json
    {scheme}://deeplink/lightning/{type}/{target}/...
    ```
- Environment-specific scheme
    
     
    | Scheme | Environment |
    | --- | --- |
    | lsc | Production environment |
    
    Note: If you’re using an environment other than production, use the lscdev scheme.
- Lightning Navigation Types: The {type} segment identifies the destination. Refer to this table for commonly used navigation types.
    
       
    | Type | Destination | Pattern | Example |
    | --- | --- | --- | --- |
    | o | Object page | /lightning/o/{ObjectApiName}/{action} | /lightning/o/Visit/new |
    | r | Record page | /lightning/r/{ObjectApiName}/{RecordId}/{action} | /lightning/r/Visit/{recordId}/view |
    | n | Lightning component (tab) | /lightning/n/{component\_name} | /lightning/n/lsc4ce\_\_IntelligentContent |
    | page | Lightning page | /lightning/page/{page\_name} | /lightning/page/home |
    
    Additional Lightning navigation destinations are supported depending on the target page. For the full list of Lightning navigation URL patterns, see [Deep Linking Format for Life Sciences](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_deep_linking_format.htm&type=5&language=en_US).
- Examples:
    
    Open an existing Account record
    
    ```json
    lsc://deeplink/lightning/r/Account/<AccountRecordID>/view
    ```
    
    Create a Visit record with parameter
    
    ```json
    lsc://deeplink/lightning/o/Visit/new?accountid=<AccountRecordID>
    ```
    
    Open the Intelligent Content tab
    
    ```json
    lsc://deeplink/lightning/n/lsc4ce__IntelligentContent
    ```

## External Website Navigation

Redirects users to web content using the standard HTTPS URLs.

- General Structure:
    
    ```json
    https://{website-url}
    ```
- Example:
    
    ```json
    {
            "title": "Learn More About Immunexis",
            "action": "https://my.immunexisclinic.org/health/articles/x432335-rheumatologist"
            }
    ```

## External Application Navigation

Opens third-party apps (like Slack or Microsoft Teams) installed on the user's device using specific application URL schemes.

- General Structure:
    
    ```json
    {app-scheme}://{app-path}
    ```
- Example:
    
    ```json
    {
            "title": "Discuss in Slack",
            "action": "slack://channel?team=xxxxxxxxx&id=yyyyyyyyyyy"
            }
    ```

#### See Also

- [_Salesforce Help_: Deep Linking for the Life Sciences Cloud Mobile App](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_deep_linking.htm&type=5&language=en_US)