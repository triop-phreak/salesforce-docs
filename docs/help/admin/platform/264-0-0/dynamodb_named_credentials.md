---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8a7acb75975138b3f1830906f940362b56b62aee86ad8342d859ccd34e85d5f
title: Define a Legacy Named Credential for Salesforce Connect Adapter for Amazon DynamoDB
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/dynamodb_named_credentials.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.dynamodb_named_credentials.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 499fd6ea35f7bb25040cb1b35e1cd2025e13e6978314824cbb81299cfdfd497f
description: Create a legacy named credential that specifies the URL of a callout endpoint as Amazon DynamoDB endpoint and provides the required authentication parameters.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Define a Legacy Named Credential for Salesforce Connect Adapter for Amazon DynamoDB

Create a legacy named credential that specifies the URL of a callout endpoint as Amazon DynamoDB endpoint and provides the required authentication parameters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100434e63">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100434e63 ">To view named credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100434e63 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100434e63 ">To create, edit, or delete named credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100434e63 ">Customize Applications</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_important.png)

Important In Winter ’23, Salesforce introduced an improved named credential that is extensible, customizable, and more secure. We strongly recommend that you use this preferred credential instead of legacy named credentials, which are no longer updated or enhanced. For information on extensible, customizable named credentials, see [Named Credentials Schema](https://help.salesforce.com/s/articleView?id=xcloud.nc_parts_of_nc.htm&type=5&language=en_US).

1. From Setup, enter Named Credentials in the Quick Find box, then select **Named Credentials**.
2. To create a new legacy named credential, click **New Legacy** from the dropdown menu.
3. Complete the fields.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:75%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100434e141">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100434e144">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d100434e141 ">
                  <samp class="parmname">Label</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100434e144 ">A user-friendly name for the named credential that’s
                  displayed in the Salesforce user interface.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d100434e141 ">
                  <samp class="parmname">Name</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100434e144 ">A unique identifier that’s used to refer to this named
                  credential from callout definition while creating an
                  external data source for Amazon DynamoDB.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d100434e141 ">
                  <samp class="parmname">URL</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100434e144 ">
                  <p>The URL of the Amazon DynamoDB endpoint.</p>
                  <p>Sample format
                    for the URL would be <code>https://dynamodb.<em>REGION</em>.amazonaws.com</code></p>
                  <p style="margin-bottom:0;">For
                    example, if the AWS region is
                    <kbd>us-east-1</kbd>, the URL would be
                    <code>https://dynamodb.us-east-1.amazonaws.com</code>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d100434e141 ">
                  <samp class="parmname">Identity Type</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100434e144 ">Select <strong class="uicontrol">Named Principal</strong> to
                  designate one user account on the Amazon DynamoDB external
                  system for all your Salesforce org users.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d100434e141 ">
                  <samp class="parmname">Authentication Protocol</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100434e144 ">
                  <p>Select <strong class="uicontrol">AWS Signature Version 4</strong> and
                    complete the following fields.</p>
                  <ol>
                    <li><samp class="parmname">AWS Access Key ID</samp>: First part
                      of the access key used to sign programmatic requests
                      to AWS.</li>
                    <li><samp class="parmname">AWS Secret Access Key </samp>: Second
                      part of the access key used to sign programmatic
                      requests to AWS.</li>
                    <li><samp class="parmname">AWS Region </samp>: The AWS region
                      name for the named credential’s endpoint. For
                      example, <kbd>us-east-1</kbd>.</li>
                    <li><samp class="parmname">AWS Service</samp>:
                      <kbd>dynamodb</kbd>, which is the AWS
                      utility to access.
                    </li>
                  </ol>
                </td>

              </tr>
            </tbody>
          </table>

#### See Also

- [_Amazon DynamoDB Developer Guide_: Getting an AWS Access Key](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/SettingUp.DynamoWebService.html#)
- [Named Credentials](https://help.salesforce.com/s/articleView?id=xcloud.named_credentials_about.htm&type=5&language=en_US)
- [Salesforce Connect Adapter for Amazon DynamoDB](https://help.salesforce.com/s/articleView?id=platform.dynamodb_adapter_about.htm&release=264.0.0&type=5 "Connect to Amazon DynamoDB to access and integrate DynamoDB data into Salesforce applications. With this adapter, take advantage of the flexible data storage capabilities of Amazon DynamoDB that provides fast and predictable performance combined with customer 360-degree view captured in Salesforce.")