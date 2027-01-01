---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bcd1bd6e610031c099d4df25421655a0523e0b12bcd4f00831f39e7dcf0065dc
title: Reschedule Visits with Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_home_health_reschedule_visits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_home_health_reschedule_visits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98e1e039fd54d68ac5ff3af6bbb318ad246102bf8c027a2447de6a93a440b65f
description: If a patient is unavailable for a visit, you can reschedule that visit from their patient record page.
products:
  - Health
release: "264"
---
# Reschedule Visits with Home Health

If a patient is unavailable for a visit, you can reschedule that visit from their patient record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52201e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52201e63 ">To reschedule visits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52201e63 ">Manage Home Health</td>

          </tr>
        </tbody>
      </table>

The location of the user interface where you can schedule visits depends on how your Salesforce admin configures your org. If you can’t find the user interface, ask your Salesforce admin for help.

1. In the App Launcher, find and select **Home Health**.
2. Go to the **Accounts** tab and open the patient’s record page.
3. In the All Home Visits section, select the visit, click the Action button, and then select **Reschedule Visit**.
    
    Use the calendar view and filters to zero in on particular visits.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note
    
    You can’t reschedule a visit that’s part of a group visit.
    
    If you reschedule one of the dependent visits, Home Health reschedules the other visit as well.
4. Select the date that the patient wants to reschedule the visit to.
5. Select an appropriate scheduling policy. If you don’t know what scheduling policy to use, ask your Salesforce admin for help.
6. Click **Next** and **Finish**.

That’s all you need to do for now. The assignment for the rescheduled visit happens in the background and we’ll notify you when we’re done.