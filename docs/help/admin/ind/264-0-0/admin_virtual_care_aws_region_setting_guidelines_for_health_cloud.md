---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3365d3df3ce40be3653579c05e3a188aea1e3527ea7473a7f36dcb36af55a5d6
title: AWS Region Setting Guidelines for Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_virtual_care_aws_region_setting_guidelines_for_health_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_virtual_care_aws_region_setting_guidelines_for_health_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90cc2c65ba8f97855eeb4b86d1c5ab61ab77aa6281c7a741ecb5f1416b23128b
description: Virtual Care includes the ability to select multiple regions to meet your relevant security, data storage, and governmental requirements. We recommend using the provided region suggestions.
products:
  - Health
release: "264"
---
# AWS Region Setting Guidelines for Health Cloud

Virtual Care includes the ability to select multiple regions to meet your relevant security, data storage, and governmental requirements. We recommend using the provided region suggestions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important This article provides guidelines on potential AWS data region options that customers may use to configure their Amazon Chime SDK meeting services in order to meet their specific use case or compliance needs. However, customers are solely responsible for ensuring that the setup, configuration, and usage of any AWS services meet their own legal and compliance requirements (including any customer agreement they have with AWS).

Amazon Chime SDK meetings have control regions and media regions. Control regions have an API endpoint that is used to create, update, and delete meetings. Media regions host the actual meetings. Customers can configure their Amazon Chime SDK meeting control regions and media regions using the Amazon Chime SDK meetings region options listed in the table. This information is entered into the Video Visits Configuration.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Country</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Control Region</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Media Region</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Australia</td><td class="slds-cell-wrap" style="vertical-align:top;">ap-southeast-1</td><td class="slds-cell-wrap" style="vertical-align:top;">ap-southeast-2</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Spain</td><td class="slds-cell-wrap" style="vertical-align:top;">eu-central-1</td><td class="slds-cell-wrap" style="vertical-align:top;">eu-central-1 OR eu-west-1 OR eu-north-1</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">United Kingdom</td><td class="slds-cell-wrap" style="vertical-align:top;">eu-central-1</td><td class="slds-cell-wrap" style="vertical-align:top;">eu-central-1 OR eu-west-2</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">United States</td><td class="slds-cell-wrap" style="vertical-align:top;">us-east-1 OR us-west-2</td><td class="slds-cell-wrap" style="vertical-align:top;">us-east-1 OR us-west-1 or us-west-2</td></tr></tbody></table>

#### See Also

- [_Salesforce Help_: Configure Video Visits](https://help.salesforce.com/s/articleView?id=ind.admin_virtual_care_configure_video_visits.htm&release=264.0.0&type=5 "Now that you have connected the AWS account to Salesforce, you can configure the Video Visit utility. Input the appointment types that use the video feature, choose a transcription type, and provide the storage place for transcripts.")
- [_External_: Amazon Chime SDK Available Regions](https://docs.aws.amazon.com/chime-sdk/latest/dg/sdk-available-regions.html)