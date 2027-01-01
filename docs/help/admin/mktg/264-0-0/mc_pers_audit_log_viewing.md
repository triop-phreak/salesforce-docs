---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1c50d342e80a75c40a719d6c951a21748221730246e54543f354f9c5b930727
title: View the Personalization Audit Log
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_audit_log_viewing.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_audit_log_viewing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4135016bc00d39d7db97cac6932c08c3c6dcaf3da7eaec9eb3415deb9a2d273
description: Administrators can use Marketing Cloud Personalization’s Audit Log to view access and activity records in support of compliance and investigation efforts. The Audit Log includes events related to authentication, user management, API token management, campaigns, templates, catalog configurations, and other activity for a dataset.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# View the Personalization Audit Log

Administrators can use Marketing Cloud Personalization’s Audit Log to view access and activity records in support of compliance and investigation efforts. The Audit Log includes events related to authentication, user management, API token management, campaigns, templates, catalog configurations, and other activity for a dataset.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83637e38">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83637e38 ">To view the Audit Log:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83637e38 ">A role with Administrator permissions</td>

          </tr>
        </tbody>
      </table>

1. From the bottom section of the main navigation, select **Audits**.
    
    Audit events are grouped by event type, and include the following, as well as other events:
    
     
    | Item | Description |
    | --- | --- |
    | **API Token** | Events related to API token management. For example, a user creates an API token. |
    | **Authentication** | Events related to user authentication. For example, a user logs in to Personalization. |
    | **Campaign** | Events related to campaigns. For example, a user creates a campaign. |
2. To filter by user, affected object ID, account, or action type, click the **Filter By** field and select a filter.
3. To filter by date to see only those events that happened during a specific time period, change the date selector at the top.
4. To display a detailed JSON representation of an object affected by an event, select an event and view the **Current** tab.
5. To compare two events that affect the same object:
    1. Click the **Filter By** field and select **Affected Object ID**.
    2. Select the first event.
    3. Press the SHIFT key and select the second event.
    4. View the difference between the two versions of the affected object.