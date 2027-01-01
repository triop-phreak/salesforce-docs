---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b75016735489b4b02c5fd8b5364136324a10bea2e834aaae9c5c385be06a52c2
title: Set Up Health Check Stack for Provisioned Contact Centers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_health_check_amazoncc.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_health_check_amazoncc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81c8d56d26c74d637e45392ecf115589bd8fd83312ac7c5a1fb4f208abd9e37e
description: To run service checks in a contact center, authorize Salesforce to install and run the HealthCheck Lambda function with the IAM role in your AWS account.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up Health Check Stack for Provisioned Contact Centers

To run service checks in a contact center, authorize Salesforce to install and run the HealthCheck Lambda function with the IAM role in your AWS account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;language=en_US&amp;type=5" target="_blank">View supported editions</a>.</td></tr></tbody></table>

This article applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78621e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78621e72 ">To view the Amazon Contact Centers page: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78621e72 ">Customize Application AND Manage Call Centers </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78621e72 ">To run service checks:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78621e72 ">Salesforce Voice Contact Center Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter **Contact Centers**, and then select **Amazon Contact Centers** or **Partner Telephony Contact Centers**.
2. Open the contact center for which you want to configure the health check stack.
3. In the Contact Center details page, turn on the **Contact Center Health** option.
4. Review the authorization message. By enabling this option, you authorize Salesforce to install and use a HealthCheck Lambda function with the IAM role.
    
    ![Review the authorization message](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_install_health_check.png)
    
    Starting in the Summer ‘26 release, you can enable the Contact Center Health option only if you’ve updated your contact center to the latest version.
5. Save your changes.

You receive an email with the results of the health check stack installation in your contact center. You can run the service check when Salesforce has installed the health check stack in the contact center.