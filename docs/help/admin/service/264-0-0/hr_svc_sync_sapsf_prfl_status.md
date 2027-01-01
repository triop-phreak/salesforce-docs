---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd39aa24b153bb3207a932e205dd479558e6b593d0c8242c4d34be761e6a36a9
title: Sync Employee Profile by Status with SAP SuccessFactors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/hr_svc_sync_sapsf_prfl_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.hr_svc_sync_sapsf_prfl_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 667400ecd8ce2c0bcd4727147b542dd84e7fe8d9eeb754dee527b618d6b9197e
description: Enable the Employee Data Import integration app in your Salesforce org to sync comprehensive employee profiles between SAP SuccessFactors and Salesforce. As part of this sync, you can link SAP SuccessFactors employee statuses with their corresponding Salesforce statuses to ensure accurate synchronization. The app also updates other employee details from SAP SuccessFactors, such as end date, reporting manager, and address changes in their Salesforce profiles.
products:
  - Service Cloud
release: "264"
---
# Sync Employee Profile by Status with SAP SuccessFactors

Enable the Employee Data Import integration app in your Salesforce org to sync comprehensive employee profiles between SAP SuccessFactors and Salesforce. As part of this sync, you can link SAP SuccessFactors employee statuses with their corresponding Salesforce statuses to ensure accurate synchronization. The app also updates other employee details from SAP SuccessFactors, such as end date, reporting manager, and address changes in their Salesforce profiles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64907e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64907e59 ">To enable integration with SAP SuccessFactors:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64907e59 ">Salesforce Administrator and MuleSoft Administrator user permission with Employee Hub
              Community User add-on license.</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **MuleSoft Direct**.
2. On the Integrations Setup page, in the Available Assets area, go to the **Employee Data Import integration app**, and then click **Enable**.
3. Enter a display name for the integration. A display name is how you want the enabled integration instance to be referenced in a Salesforce org.
4. Enter the app name. Make sure it’s unique to your MuleSoft instance.
5. Select the business group that you want to enable the integration for.
6. Select the environment where you want to enable the integration.
7. Select the deployment target where you want to deploy the integration.
8. Click **Next**.
9. Enter configuration details for the app.
    
    - In the SAP SuccessFactors Statuses field, enter SAP SuccessFactors statuses for syncing employee profiles.
    - Use a comma-separated list to enter multiple statuses. To link SAP SuccessFactors and Salesforce statuses, click Additional Parameters, and then enter the SAP SuccessFactors status as the key and the Salesforce status as the value.
10. Click **Proceed** and wait for the enablement process to be completed.