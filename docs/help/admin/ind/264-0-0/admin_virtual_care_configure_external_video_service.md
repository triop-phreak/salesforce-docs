---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29342d093d19f2acb63c5f28cda0d87e19c3bf6031ab87621c67fa2f0d202f33
title: Configure External Video Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_virtual_care_configure_external_video_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_virtual_care_configure_external_video_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffb5e7aa33718c9bb3ef99bdf15055e97bd7194fa1582eeb8579b0a076dafad8
description: Virtual Care integrates with Amazon Web Services (AWS) Chime SDK to offer your users an easy-to-use, feature-rich video platform. You must work with your AWS admin to complete the integration.
products:
  - Health
release: "264"
---
# Configure External Video Service

Virtual Care integrates with Amazon Web Services (AWS) Chime SDK to offer your users an easy-to-use, feature-rich video platform. You must work with your AWS admin to complete the integration.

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

To help you get up and running, AWS provides [Guidance for Configuring Virtual Care on Salesforce Using Amazon Chime](https://aws.amazon.com/solutions/guidance/configuring-virtual-care-on-salesforce-using-amazon-chime/). This page includes detailed information about the architecture, security, and products used to create the virtual care video services. The AWS admin can follow instructions for predeployment, deployment, and upgrading an existing deployment.

Suggestions for inputs into the AWS setup:

AWS Setup Values  
| AWS Field | Input |
| --- | --- |
| Username | Salesforce admin username |
| Password | Salesforce admin password |
| Standard name | https://MyDomainName.lightning.force.com |
| Endpoint URL | https://MyDomainName.lightning.force.com/services/oauth2/token |
| Platform Event Endpoint | https://MyDomainName.lightning.force.com/services/data/v55.0/sobjects/ServiceProviderEvent |

The Service Account—AWS username is populated with Virtual Care User. Create this user by choosing a password.

After the Virtual Care User is created, then create an access key. This access key includes a Client ID and Client secret. You use these values to create a Named Credential in Salesforce.