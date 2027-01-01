---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 893ce0458bdb66cd93aaef6aa8737837ec1f8daf3092dfca81772485a1b8cd6f
title: Create Credentials for Your Intelligent Document Reader AWS Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/intelligent_document_reader_create_aws_account_named_credential.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_create_aws_account_named_credential.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc934a198f7f30712c8810b6d0ae2d3b4d3717e86404c063a3175cce637598c9
description: To authenticate the Amazon Web Services (AWS) account that you’re using for Intelligent Document Reader, create an external credential. Then create a named credential for the external credential.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Credentials for Your Intelligent Document Reader AWS Account

To authenticate the Amazon Web Services (AWS) account that you’re using for Intelligent Document Reader, create an external credential. Then create a named credential for the external credential.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Health Cloud, Manufacturing Cloud, Media Cloud, Net Zero Cloud, Nonprofit Cloud, Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Intelligent Document Reader, which requires the Intelligent Document Reader add-on.">View product and edition availability.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Intelligent Document Reader is available with the Intelligent Document Reader add-on license.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_document_reader-264-0-0-production-enus/bf152ac5-1a84-4bcf-b081-e4f3fd7d07e7/images/icon_note.png)

Note A named credential stores your AWS account information. You can create a named credential in Setup. To extract key and value pairs from documents using Intelligent Document Reader, you must first get values such as access keys, account ID, ARN, and IAM role from your AWS account. Use these AWS values to create an external credential and named credential. Additionally, create and assign a permission set to users.

1. Log in to your Salesforce org as an administrator, and then assign the Document Checklist and Intelligent Document Workspace User permission sets to the admin user.
2. Update Salesforce file settings.
    1. From Setup, in the Quick Find box, enter Salesforce Files, and then select **General Settings**.
    2. Click **Edit**, and then select **Display alternative file previews**.
    3. Save your changes.
3. Create a document type.
    1. From Setup, in the Quick Find box, enter Document Type, and then select **Document Type**.
    2. Click **New**.
    3. Specify the label, name, and form type.
    4. Save your changes.
4. Create an external credential for AWS.
    
    1. From Setup, in the Quick Find box, enter Named Credentials, and then select **Named Credentials**.
    2. On the External Credential tab, select **New**.
    3. Specify these details and save your changes. Configure STS for Temporary Access, if necessary.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:66.66666666666666%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d573e205">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d573e208">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d573e205 ">Label</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d573e208 ">A user-friendly name for the named credential that's shown in the Salesforce
                  user interface.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d573e205 ">Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d573e208 ">A unique identifier for this external credential.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d573e205 ">Authentication Protocol</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d573e208 ">
                  <p>Select AWS Signature Version 4.</p>
                  <p style="margin-bottom:0;">Intelligent Document Reader supports IAM User authentication only. You must configure the principal with an AWS access key and secret key.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d573e205 ">Service</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d573e208 ">The name of an AWS service, such as textract.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d573e205 ">Region</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d573e208 ">The AWS region for the named credential's endpoint. For example,
                  us-west-2.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d573e205 ">AWS Account ID</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d573e208 ">The 12-digit number that uniquely identifies your AWS account.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d573e205 ">Use STS for Temporary Access</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d573e208 ">To provide limited access, select the checkbox, and then specify the STS
                  access key, access secret, external ID, and duration. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_awssig4_ext_cred.htm&amp;language=en_US" target="_blank">Create and Edit an AWS Signature v4 External
                    Credential</a>.</td>

              </tr>
            </tbody>
          </table>
    
    Intelligent Document Reader supports both named credentials and legacy named credentials for AWS authentication. Both approaches use IAM User authentication with an AWS access key and secret key.
    
    - **Named Credentials (Recommended):** Use an External Credential with AWS Signature Version 4 protocol, followed by a Named Credential.
    - **Legacy Named Credentials:** Configure AWS credentials directly in a single named credential.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_document_reader-264-0-0-production-enus/bf152ac5-1a84-4bcf-b081-e4f3fd7d07e7/images/icon_important.png)
    
    Important IAM Roles Anywhere authentication is not supported for Intelligent Document Reader. Use IAM User authentication with access keys.
    
    For more information about named credential types, see [Named Credentials](https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_about.htm&language=en_US).
5. Configure the principal for the external credential.
    
    1. Open the external credential that you created.
    2. In the Principals section, click **New**.
    3. Specify the parameter name, access key, access secret, and ARN if required.
        
        See [Create Principals for AWS Signature v4](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_awssig4_ext_cred.htm&type=5&language=en_US).
    4. Save your changes.
    
    You can’t modify the principal name of an existing principal. To change these parameters, delete the principal and recreate it.
6. Create a named credential by using the external credential.
    
    1. From Setup, in the Quick Find box, enter Named Credentials, and then select **Named Credentials**.
    2. Click **New**.
    3. Specify the label, name, and URL, and select the previously created external credential.
        
        The format for the URL is https://www.aws.com. See [Create and Edit a Named Credential](https://help.salesforce.com/s/articleView?id=xcloud.nc_create_edit_named_credential.htm&type=5&language=en_US).
    4. Save your changes.
    
    When creating a named credential, make sure that you specify an Amazon Textract endpoint as the URL. See [Amazon Textract endpoints and quotas - AWS General Reference](https://docs.aws.amazon.com/general/latest/gr/textract.html).
7. Create a permission set and provide access to the external credential.
    1. From Setup, in the Quick Find box, enter Permission sets, and then select **Permission sets**.
    2. Click **New**.
    3. Specify the label and name.
    4. Save your changes.
    5. In the Apps section, click **External Credential Principal Access**, and click **Edit**.
        
        Permission sets with external credential principal access enabled can be packaged.
    6. Click **Edit**.
        
        The Edit page shows the available external credential principals, and the external credential principals that are currently enabled.
    7. Select one or more external credential principals.
    8. Save your changes.
8. Assign the new permission set to the admin user.
    1. Select the permission set.
    2. Click **Manage Assignments**, and then select **Add Assignments**.
    3. Select the user that you want to assign the permission set to, and click **Next.**
    4. Click **Assign**.
9. Assign the permission set to the Autoproc user by using this Apex code in Workbench.
    
    ```html
    insert new PermissionSetAssignment(
     AssigneeId = [SELECT Id FROM User WHERE alias = 'autoproc'].Id,
     PermissionSetId = 'SELECT PermissionSet Id'
    );
    ```
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-intelligent_document_reader-264-0-0-production-enus/bf152ac5-1a84-4bcf-b081-e4f3fd7d07e7/images/icon_note.png)
    
    Note In API clients such as Postman, query the PermissionSet object to retrieve the ID and label. Copy the specific permission set ID and replace the 'SELECT PermissionSet Id' text in the executed text box with the copied ID before you run the code.