---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb77a32a4f8949d30ab19199819addbd2d6e316189736d899c29d4f9013dd38a
title: Activate Trigger Handlers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_activate_trigger_handlers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_activate_trigger_handlers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 545b5c10030a51037fa42a92ece35c080f54494ce82a535d75d1507e5e02c885
description: Activate the trigger handlers that ensure data integrity, locking, and synchronization for Life Sciences Customer Engagement on the desktop site.
products:
  - Life Sciences
release: "264"
---
# Activate Trigger Handlers

Activate the trigger handlers that ensure data integrity, locking, and synchronization for Life Sciences Customer Engagement on the desktop site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d207513e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d207513e67 ">To manage visit settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d207513e67 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

These steps apply only to the desktop site. This functionality is available by default in the Life Sciences Cloud app.

1. From the App Launcher, find and select **Life Sciences Commercial**, and then select **Admin Console**.
2. Select **Trigger Handler Administration**.
3. Activate these trigger handlers.
    
    - ContentDocumentLinkLockHandler
    - ContentDocumentLockHandler
    - PVChangedEventUpdateAccountTerrInfo
    - PVLockHandler
    - VisitChangePrimaryAccountHandler
    - VisitLifeScienceAccountListLinkHandler
    - VisitLockHandler
    - VisitPopulateEndTimeHandler

#### See Also

- [Trigger Handler Administration](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_administration.htm&release=264.0.0&type=5 "View and activate trigger handlers in the Life Sciences Customer Engagement Admin Console.")
- [Trigger Handlers by Object](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handlers_objects.htm&release=264.0.0&type=5 "Review the names, descriptions, and trigger conditions of the trigger handlers associated with each object.")