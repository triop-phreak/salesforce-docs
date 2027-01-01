---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a75557e7ffeef2b8aad7549aab96a778f37648d266f247e412f9a2adf8a8882f
title: Mobile Offline App FAQs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_plus_offline_faq.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_offline_faq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa2f568d92b178d972b0de896ae8558295abf5b0208ce22d3ba79fe5ebd96985
description: Learn where in the Salesforce Mobile App you can use LWCs, how to use Briefcase Builder to ensure records are available offline, and get to coding.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Mobile Offline App FAQs

Learn where in the Salesforce Mobile App you can use LWCs, how to use Briefcase Builder to ensure records are available offline, and get to coding.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/images/icon_important.png)

Important Offline capabilities are no longer available with new Salesforce Mobile App Plus contracts as of July 31, 2026. If you currently use offline capabilities, you can continue using and renewing them with your contract.

## Getting Started

- How do I launch and exit the Offline App?
    
    See [Switching To and From The Offline App](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_offline_access.htm&type=5&language=en_US).
- What’s on the Home and Briefcase tabs?
    
    The Home tab contains the information users need to get started on their work. By default, the Home tab shows cards for Recently Viewed Records, Today’s Tasks, and Today’s Events. To refresh this page, pull down on the screen. To customize what’s shown on the Home tab, see [Customize The Landing Page](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_offline_landing_page.htm&type=5&language=en_US).
    
    ![Offline App Home](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/salesforce_app_plus/images/offline_home.png)
    
    The Briefcase tab shows a list of all the records that are primed and ready for offline use. The list might be empty the first time you launch the Offline App. To see the records that are available offline, tap **Download**.
    
    ![Briefcase Home](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/salesforce_app_plus/images/briefcase_home.png)
- What does the Offline App prime for offline use?
    
    See [Data That Is Primed](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_offline_primed.htm&type=5&language=en_US).
- What doesn’t the Offline App prime for offline use?
    
    See [Data That Isn’t Primed](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_offline_not_primed.htm&type=5&language=en_US).

## Records

- When I tap + to create a record, why can’t I see all the objects?
    
    The Offline App doesn’t yet support the action to create records out of the box. To enable record creation for an object, create a `<objectApiName>.create` Lightning Web Component (LWC) quick action that creates records for that object. After you build and deploy the `.create` action to your org, the object appears in the list when you tap + to create a record.
- How do I enable my Offline App to support offline record creation and online record syncing?
    
    See [Create And Sync Offline Records](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_offline_records.htm&type=5&language=en_US).

## Drafts

- What are drafts and how are they synced?
    
    See [Create And Sync Offline Records](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_offline_records.htm&type=5&language=en_US)
- Why did my draft fail to sync?
    
    A draft can fail to sync for these reasons:
    
    - The draft failed to pass validation checks on a custom object or field value. The validation failure can apply to a single field or multiple fields. These validation checks occur only on the server.
    - There were changes to the record that conflict with the draft on the mobile device. For example, if a draft references or modifies a record that was deleted since the previous sync, the sync fails.
    
    Drafts sync to the server in the order they were created. If you have multiple drafts queued to sync, and a draft fails to sync, the remaining drafts remain in the queue until you delete or fix the failed draft.
    
    To delete a draft that failed to sync, tap **Undo**. This action reverts the record change contained in the draft.
    
    To fix a draft that failed to sync due to validation checks, tap **Edit**. Your Offline App needs to have an `<objectApiName>.edit` LWC quick action to support editing drafts.

## Development

- How do I debug my Lightning Web Components (LWC) for the Offline App?
    
    See [Debug Lightning Web Components](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/dx_harness_app_debug.htm) in the Mobile Offline Developer Guide.
- How do I get quick actions to show in the action bar when I view a record?
    
    ![Record Home LWC Quick Actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/salesforce_app_plus/images/record_lwc_qa.png)
    
    Add the quick action to the object’s main layout. For instructions, see Adding LWC Quick Actions to Mobile Layouts.
    
    After you add a quick action to the action bar, the action appears on any record in the object’s main layout. If you want users to navigate to screens conditionally, configure LWCs to display links or buttons conditionally.
    
    Some quick actions are automatically removed from the action bar when the action isn’t necessary while viewing a record. For example, the `<objectApiName>.view` action is removed because the user is already viewing the record. Similarly, the `<objectApiName>.create` action is removed from the action bar of an existing record, but the action is available when you tap + to create a record.
- Where can users find the LWC quick actions that I create?
    
    There are several ways:
    
    - If a record appears on one of the cards in the Home screen, tapping on it will attempt to navigate to the `<objectApiName>.view` quick action. See I’m not able to view a record when I tap it. What’s going on?
    - Tapping a record from the All Records list similarly navigates to the `<objectApiName>.view` quick action.
    - Author an LWC that extends [NavigationMixin](https://developer.salesforce.com/docs/component-library/bundle/lightning-navigation/documentation), and navigate to one of your LWC quick actions:
        
        ```
        {
          "type": "standard__quickAction",
          "attributes": { "actionName": "<objectApiName>.<actionName>" },
          "state": { "recordId": recordId, "objectapiName": objectApiName }
        }
        ```