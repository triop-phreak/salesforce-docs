---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78273ad6245b088c3140e9e97a58a49ef2ab46052bfcfc0f8ffc7d3787e2572f
title: Cancel Visits with Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_cancel_visits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_cancel_visits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e11931da1e35ca5cacee707ca8d4cdab6c548d39ad20bbbc130ef58e7150b8a5
description: Visit cancellations are unavoidable. That’s why Home Health provides a quick and flexible cancellation process to save time, minimize manual errors, and promote efficient resource utilization. As a scheduler, you can cancel a single visit or multiple upcoming recurring visits in one go if your care resources or patients can’t make it to their appointments on the scheduled date.
products:
  - Health
release: "264"
---
# Cancel Visits with Home Health

Visit cancellations are unavoidable. That’s why Home Health provides a quick and flexible cancellation process to save time, minimize manual errors, and promote efficient resource utilization. As a scheduler, you can cancel a single visit or multiple upcoming recurring visits in one go if your care resources or patients can’t make it to their appointments on the scheduled date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d139993e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d139993e63 ">To cancel visits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d139993e63 ">Manage Home Health</td>

          </tr>
        </tbody>
      </table>

The location of the user interface where you can cancel visits depends on how your Salesforce admin configures your org. If you can’t find the user interface, ask your Salesforce admin for help.

1. In the App Launcher, find and select **Home Health**.
2. Go to the **Accounts** tab and open the patient’s record page.
3. In the All Home Visits section, select the visit.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note Use the calendar view and filters to find specific visits.
4. Click the Action button, and then do one of the following:
    
    - To cancel a single start of care visit or recurring visit, select **Cancel Visit**.
    - To cancel subsequent recurring visits, select **Cancel Subsequent Visits**. If the visit count is more than 25, Home Health may require some additional time to process the cancellations.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note
    
    If you cancel one of the dependent visits, Home Health cancels the other visit as well. And, if you cancel subsequent visits, Home Health cancels all subsequent and dependent visits.
    
    If you cancel a visit that’s part of a group visit, Home Health cancels the visit and removes it from the group. There are no other changes to the group visit.
5. Enter the cancellation reason and then click **Confirm**.
    
    A message confirming the cancellation appears.
6. Click **OK**.