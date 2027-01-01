---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f8c357fec5af4dde84af23c104d2b250ddf816f23617a496053c2de4910a497
title: Set up an Integration to Get Credit Score History from Equifax
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_create_an_integration_definition_to_get_credit_score_history_from_equifax.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_create_an_integration_definition_to_get_credit_score_history_from_equifax.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 513f28add443dc1d08a4ce188f78d6baf4865e88887a4610f31cbbb96f9116b5
description: Integrate your Salesforce org with Equifax to access consumer credit history by using the integration definition template. Set up provider operations to obtain credit history as a JSON response or a PDF document.
products:
  - Financial Services
release: "264"
---
# Set up an Integration to Get Credit Score History from Equifax

Integrate your Salesforce org with Equifax to access consumer credit history by using the integration definition template. Set up provider operations to obtain credit history as a JSON response or a PDF document.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d132037e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d132037e72 ">To create the integration definition for Equifax:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d132037e72 ">Digital Lending permission set</td>

          </tr>
        </tbody>
      </table>

Get the equifax credentials from your Equifax account page.

1. In Setup, in the Quick Find box, enter Integration Definitions, and then select **Integration Definitions**.
2. Click **New** and select **Use a template.**
3. Select **EquifaxOneViewUS** as the provider name.
4. For the Provider Operation Name, select **requestConsumerCreditReport** to get the JSON response with the credit history.
5. Enter a name and developer name.
6. Click **Next**.
7. Click **Configure External Credential**.
8. The input and output processors populate automatically.
    
    The integration definition is invoked by the EquifaxOneViewUSInputProcessor integration procedure. The EquifaxOneViewUSInputProcessor integration procedure calls the EquifaxOneViewUSInputProcessor data mapper.
    
    The EquifaxOneViewUS\_InputProcessor\_Procedure\_1 input processor calls the EquifaxOneViewUSInputProcessor data mapper. Similarly, EquifaxOneViewUS\_OuputProcessor\_Procedure\_1 output processor calls the EquifaxOneViewUSOuputProcessor data mapper.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)
    
    Important The default input and output integration procedures generate the request format for the test environment. To use the integration definition in a sandbox, clone the EquifaxOneViewUS\_InputProcessor\_Procedure\_1 and EquifaxOneViewUS\_OuputProcessor\_Procedure\_1 integration procedures, and add the attributes that match your input payload.
9. Enter the credentials created during the Equifax account configuration.
10. Save your changes
11. Activate the integration definition.

From the Named Credentials setup page, verify if the StandardEquifaxOneViewUS named credential and its associated principal are created. Make sure that you can only see the Client ID but not the Client Secret when checking the principal credentials.

To get the credit history report in PDF format, create an integration definition by using the EquifaxOneViewUS template. Select **requestConsumerCreditReportPDF** as the provider operation name.

![Integration Definition to get the Credit Report in PDF](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/digital_lending/fsc_digital_lending_equifax.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note To get the credit history report in PDF format, first set up the integration definition by using the **requestConsumerCreditReport** provider operation.