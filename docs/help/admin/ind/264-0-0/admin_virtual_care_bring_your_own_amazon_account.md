---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffd3fa92ca3995d9ffe9b357eb0e532dbcbdf24b13625ef7b3ea3cf12ff41829
title: Amazon Account Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_virtual_care_bring_your_own_amazon_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_virtual_care_bring_your_own_amazon_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1f466b6430ea5d2059ae14ce5db0230e39ec31a874e86dbd144d4c1d821dacd
description: Virtual Care uses Amazon EventBridge API Destinations to connect events from Amazon Chime SDK to Salesforce Platform Events. Use your own Amazon Account to set up Virtual Care.
products:
  - Health
release: "264"
---
# Amazon Account Requirements

Virtual Care uses Amazon EventBridge API Destinations to connect events from Amazon Chime SDK to Salesforce Platform Events. Use your own Amazon Account to set up Virtual Care.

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

The Amazon Chime SDK and Amazon Chime APIs provide the backend support for the video call feature in the telehealth session between provider and patient. Virtual Care closed captioning employs real-time streaming of audio to Amazon Transcribe Medical for processing the transcript and to record the results.

To help you get up and running, AWS provides [Guidance for Configuring Virtual Care on Salesforce Using Amazon Chime](https://aws.amazon.com/solutions/guidance/configuring-virtual-care-on-salesforce-using-amazon-chime/). This page includes detailed information about the architecture, security, and product used to create the virtual care video services. The AWS administrator can follow instructions for predeployment, deployment, and upgrading an existing deployment.

Ask the AWS administrator to follow these guidelines to set up the AWS account to implement Virtual Care:

- Dedicate an AWS account to the Salesforce Virtual Care Console application workload
- Run an AWS CloudFormation template to create the necessary resources
- Provide access to the AWS Console
- Install the AWS Command Line Interface
- Create a Connected App with Salesforce Health Cloud

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Connected apps creation is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. However, we recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm&language=en_US) instead. If you must continue creating connected apps, contact Salesforce Support.

See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1&language=en_US) for more details.

When you enable Virtual Care, accept the disclaimer on the confirmation screen.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important Review the disclaimer closely before accepting it. The integration with your BYOA AWS Services isn’t covered by your organization’s MSA with Salesforce.