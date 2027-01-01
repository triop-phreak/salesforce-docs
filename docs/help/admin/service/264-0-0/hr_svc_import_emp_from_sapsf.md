---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3d8842cdeebfbf1389578a8d4f80dc6ee932128c7f13f1f7a2f76ce7429acf9
title: Import Employees from SAP SuccessFactors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/hr_svc_import_emp_from_sapsf.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.hr_svc_import_emp_from_sapsf.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c181e68656c8d81add23f1d8afa2c073adbdad9ccf4727f13ddbdc6b2bac5ce9
description: To import employee details from SAP SuccessFactors to Salesforce, enable the integration feature to establish a connection between the two platforms.
products:
  - Service Cloud
release: "264"
---
# Import Employees from SAP SuccessFactors

To import employee details from SAP SuccessFactors to Salesforce, enable the integration feature to establish a connection between the two platforms.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d194354e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d194354e59 ">To enable integration with SAP SuccessFactors:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d194354e59 ">Salesforce Administrator and MuleSoft Administrator user permission with Employee Hub
              Community User add-on license.</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **MuleSoft Direct**.
2. On the Integrations Setup page, in the Available Assets area, go to the Employee Data Import integration app, and then click **Enable**. The Employee Data Import integration app requires 0.2 vCore to run on the MuleSoft Anypoint platform.
3. Enter a display name for the integration. A display name is how you want the enabled integration instance to be referenced in a Salesforce org.
4. Enter the app name. Make sure it’s unique to your MuleSoft instance.
5. Select the business group that you want to enable the integration for.
6. Select the environment where you want to enable the integration.
7. Select the deployment target where you want to deploy the integration.
8. Click **Next**.
9. Provide the required configuration details.
    
    - The Employee Data Import integration app imports and links employee details from SAP SuccessFactors to Salesforce. This data includes the employee's location, organization, and manager details. After the sync, the reporting manager for an employee is shown in the Reports To field on the employee's Person Account.
    - To reuse the configuration settings of a saved connection, click **Use a saved connection** and select the connection from the Connection Name dropdown. See [Enable Integrations](https://help.salesforce.com/s/articleView?id=ind.enable_integration_assets.htm&language=en_US).
10. Click **Proceed** and wait for the enablement process to be completed.