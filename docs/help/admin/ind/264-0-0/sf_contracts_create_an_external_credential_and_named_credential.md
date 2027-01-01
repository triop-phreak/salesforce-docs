---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8270935949ff9571da5d4b28a82c2f316ae52c83bafbad64d4e01ca147cf0854
title: Create an External Credential and Named Credential
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_an_external_credential_and_named_credential.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_an_external_credential_and_named_credential.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b841717c9654901e39531a651a8bdf2e5e7e53a93fb89600ba478791908045b
description: To use Contracts AI for the extraction of contract details, create an external credential.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create an External Credential and Named Credential

To use Contracts AI for the extraction of contract details, create an external credential.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13122e82">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13122e85">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d13122e82 ">To enable Einstein and Contracts AI settings </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d13122e85 ">
              <p>Contracts AI Clause Designer</p>
              <p>AND</p>
              <p>Prompt Template Manager</p>
              <p>AND</p>
              <p>NLP Service</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Scoring Framework Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Named Credentials, and then select **Named Credentials**.
2. Click the **External Credentials** tab.
3. To create an external credential, click **New**.
4. Complete these fields.
    1. Label: A user-friendly name for the external credential that’s shown in Salesforce, such as in list views.
    2. Name: A unique identifier that refers to this external credential from callout definitions and through the API.
    3. Authentication Protocol: **AWS Signature Version 4**
    4. Service: texttract
    5. Region: us-west-2
    6. AWS Account Id: Account ID you copied from the **Dashboard** | **AWS Account** section.
5. Save your changes.
6. Configure principals for the external credential.
    1. Open the external credential that you created.
    2. In the Principals section, click New.
    3. Complete these fields.
        
        - Parameter Name: A unique identifier that’s used to refer to this principal.
        - Access Key: Paste the access key you copied from the user you created.
        - Access Secret: Paste the access secret you copied from the user you created.
        - IAM Role ARN: Paste the access secret you copied from the role you created.
    4. Save your changes.
7. Create a named credential for your external credential.
    1. From Setup, in the Quick Find box, enter Named Credentials, and then select **Named Credentials**.
    2. To create a named credential, click **New**.
    3. Complete these fields.
        
        - Label: A user-friendly name for the named credential that’s shown in Salesforce, such as in list views.
        - Name: A unique identifier that refers to this named credential from callout definitions and through the API.
        - URL: Enter the root URL of the callout endpoint. The URL must begin with https:// and can include a path, but not a query string. For example, enter a URL such as https://www.salesforce.com.
        - External Credential: Select the external credential you created.
    4. Save your changes.

**See Also**

[Create and Edit an AWS Signature v4 External Credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_awssig4_ext_cred.htm&type=5&language=en_US)

[Create and Edit a Named Credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_named_credential.htm&type=5&language=en_US)