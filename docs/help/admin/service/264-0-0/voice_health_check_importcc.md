---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a1e7de42d6a307056b32878a56a464a0b7b5786ea2c0f2a689852a56ed245590
title: Set Up Health Check Stack for Contact Centers Created Through XML Import
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_health_check_importcc.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_health_check_importcc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73259a0f0f23594362c5d17dcf848bb9a5506ba740fdeaa1a805ab2482b3013a
description: Install the health check stack in your AWS account for contact centers manually created through XML import.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up Health Check Stack for Contact Centers Created Through XML Import

Install the health check stack in your AWS account for contact centers manually created through XML import.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;language=en_US&amp;type=5" target="_blank">View supported editions</a>.</td></tr></tbody></table>

This article applies to:

- Salesforce Voice with Partner Telephony from Amazon Connect (Voice manually integrated with your Amazon Connect instance by importing the contact center definition XML file)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d128267e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128267e69 ">To view the Amazon Contact Centers page: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128267e69 ">Customize Application AND Manage Call Centers </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128267e69 ">To run service checks:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128267e69 ">Salesforce Voice Contact Center Admin</td>

          </tr>
        </tbody>
      </table>

1. Install the BYOAHealthCheckStack.yaml in your AWS account from the [GitHub](https://github.com/service-cloud-voice/ServiceCloudVoiceLambdas/tree/master/cloudformation) repository.
2. Retrieve the ARN of the `HealthCheckRole` created by the health check stack.
3. Edit your contact center definition XML file.
4. Add the `reqSCVHealthCheckRole` property in the `reqHvcc` section and set its value to the `HealthCheckRole` ARN. The `reqSCVHealthCheckRole` property must be in `*-SCVHealthCheckRole` format.
5. Add the `reqSCVHealthCheckLambdaArn` property in the `reqHvcc` section and set its value to the `SCVHealthCheckLambda` ARN.
6. Import the updated XML file to your contact center.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note The health check stack version must be the same as the contact center version.

In a multi-org setup, after installing the health check stack, add the value of the Health Check Lambda ARN for the `reqSCVHealthCheckLambdaArn` property within the `reqHvcc` section in the contact center XML file