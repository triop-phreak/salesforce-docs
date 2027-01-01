---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2e3645fd8e2ed4acd16d50a70714f91eeced1e4e0a310d34880706f512b67ab
title: Import Employees from Workday
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_import_employee_from_workday.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_import_employee_from_workday.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5159af2fc7549224c3e08b49e5cbde5183ed5d44bea778af6ea9e1a47a163324
description: To import employee details from Workday to Salesforce, enable the integration feature to establish a connection between the two platforms.
products:
  - Service Cloud
release: "264"
---
# Import Employees from Workday

To import employee details from Workday to Salesforce, enable the integration feature to establish a connection between the two platforms.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d172992e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d172992e55 ">To enable integration with Workday:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d172992e55 ">
              <p>Salesforce Administrator profile with SvcCloudEmpHubHrAddOn license</p>
              <p>AND</p>
              <p style="margin-bottom:0;">MuleSoft Administrator profile</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **MuleSoft Direct**.
2. On the Integrations Setup page, in the Available Assets area, go to the Employee Data Import integration app, and then click **Enable**.
    
    The Employee Data Import integration app requires 0.2 vCore to run on the MuleSoft Anypoint platform.
3. Enter a display name for the integration.
    
    A display name is how you want the enabled integration instance to be referenced in a Salesforce org.
4. Enter the app name.
    
    Make sure that the app name is unique to your MuleSoft instance.
5. Select the business group that you want to enable the integration for.
6. Select the environment where you want to enable the integration.
7. Select the deployment target where you want to deploy the integration.
8. Click **Next**.
9. Enter configuration details for each of the dependent apps.
    
    - The Workday Employee Data Sync dependent app imports employee details, including the location, organization, and manager details from Workday to Salesforce.
    - The Employee Salesforce Integration dependent app links the imported locations and organizations with the associated employees. The reporting manager for an employee is shown in the Reports To field on the employee's Person Account.
    
    To reuse the configuration settings of a saved connection, click **Use a saved connection** and select the connection from the Connection Name dropdown. See [Enable Integrations](https://help.salesforce.com/s/articleView?id=ind.enable_integration_assets.htm&type=5&language=en_US).
10. Click **Proceed** and wait for the enablement process to be completed.