---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bd4bc7579b2561b0be014f5598b95e48387b4e37bffff59328479d36c30defc
title: Enable Mulesoft for Integration for Real-Time Account and Financial Account Information
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_fa_enable_mulesoft_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_fa_enable_mulesoft_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afeec9bef16e2a5c44f296e1e343e81a4c0bf192e39dde75eab8ddb700141a11
description: Turn on Mulesoft integration.
products:
  - Financial Services
release: "264"
---
# Enable Mulesoft for Integration for Real-Time Account and Financial Account Information

Turn on Mulesoft integration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d265381e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d265381e72 ">To use Get Financial Account Details and Get Financial Account Transactions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d265381e72 ">
              <p style="margin-bottom:0;" dir="ltr">Financial Services Cloud Extension OR Financial Services Cloud Foundations OR
                FSC Sales or FSC Service</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d265381e72 ">To assign permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d265381e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, in the Quick Find box, enter Integrations Setup, and then select **Integrations Setup**.
2. In Financial Services Cloud Integrations, click **I accept the terms and conditions**.
3. Turn on **Financial Services Cloud Integrations**.
4. Click **Connect to Mulesoft Instance**.
    
    ![Connect to mulesoft](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/financial_account_transactions/fsc_fa_connect_to_mulesoft.png)
5. Select a service and click **Next**.
6. Enter your Mulesoft username and password and click **Sign In**.
7. Click **Grant Access to** <your username>.
    
    It takes a few minutes for Salesforce to connect to Mulesoft.
8. Locate the API to connect to and click **Enable**.
9. In Setup, in the Quick Find box, enter Named Credential, and then select **Named Credential**.
10. Verify that a named credential is added with the URL to the enabled MuleSoft connector.
    
    ![FSC named credential](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/financial_account_transactions/fsc_fa_named_credential.png)