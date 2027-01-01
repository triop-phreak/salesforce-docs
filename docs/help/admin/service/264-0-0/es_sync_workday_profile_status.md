---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da80f627cff472cbc5d67b0c2d2b0aefe8d093ff0b955fc4673a69765fcc12a5
title: Sync Employee Profile by Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_sync_workday_profile_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_sync_workday_profile_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5cb3b0ac5e536950f9ebbdc97aa1d73798c0da07dbfe2060511ae506380950d
description: Enable the Employment Status Data Import app in your Salesforce org to sync the employee profile between Workday and Salesforce by employee status. Link Workday employee statuses with their corresponding Salesforce statuses to ensure accurate synchronization. The Employment Status Data Import app also updates other employee details from Workday, such as end date, reporting manager, and address changes, in their Salesforce profiles.
products:
  - Service Cloud
release: "264"
---
# Sync Employee Profile by Status

Enable the Employment Status Data Import app in your Salesforce org to sync the employee profile between Workday and Salesforce by employee status. Link Workday employee statuses with their corresponding Salesforce statuses to ensure accurate synchronization. The Employment Status Data Import app also updates other employee details from Workday, such as end date, reporting manager, and address changes, in their Salesforce profiles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83796e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83796e55 ">To enable integration with Workday:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83796e55 ">
              <p>Salesforce Administrator profile with SvcCloudEmpHubHrAddOn license</p>
              <p>AND</p>
              <p style="margin-bottom:0;">MuleSoft Administrator profile</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **MuleSoft Direct**.
2. On the Integrations Setup page, in the Available Assets area, go to the Employment Status Data Import, and then click **Enable**.
3. Enter a display name for the integration.
    
    A display name is how you want the enabled integration instance to be referenced in a Salesforce org.
4. Enter the app name.
    
    Make sure that the app name is unique to your MuleSoft instance.
5. Select the business group that you want to enable the integration for.
6. Select the environment where you want to enable the integration.
7. Select the deployment target where you want to deploy the integration.
8. Click **Next**.
9. Enter configuration details for the dependent app.
    
    - In the Workday Statuses field, enter Workday statuses for syncing employee profiles.
    - Use a comma-separated list to enter multiple statuses. To link Workday and Salesforce statuses, click **Additional Parameters**, and then enter the Workday status as the key and the Salesforce status as the value.
10. Click **Proceed** and wait for the enablement process to be completed.