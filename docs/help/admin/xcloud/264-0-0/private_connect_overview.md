---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19a633ff004aca4c3f1d5efd6082be4d6269928dd2273075e077bd7668e78361
title: Secure Cross-Cloud Integrations with Private Connect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/private_connect_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.private_connect_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f93f6387d44cf24386cb7b95187b98a8e61e098c59e4787a28524e3b397f63b6
description: When you integrate your Salesforce org with applications hosted on third-party cloud services, it’s essential to be able to send and receive HTTP/s traffic securely. With Private Connect, increase security on your Amazon Web Services (AWS) integrations by setting up a fully managed network connection between your Salesforce org and your AWS Virtual Private Cloud (VPC). Then, route your cross-cloud traffic through the connection instead of over the public internet to reduce exposure to outsider security threats.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Secure Cross-Cloud Integrations with Private Connect

When you integrate your Salesforce org with applications hosted on third-party cloud services, it’s essential to be able to send and receive HTTP/s traffic securely. With Private Connect, increase security on your Amazon Web Services (AWS) integrations by setting up a fully managed network connection between your Salesforce org and your AWS Virtual Private Cloud (VPC). Then, route your cross-cloud traffic through the connection instead of over the public internet to reduce exposure to outsider security threats.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Private Connect is available in partnership with AWS via a feature called AWS PrivateLink. PrivateLink provides private connectivity between VPCs, AWS services, and on-premise applications on the Amazon Network. Connect your existing or new AWS VPC to a Salesforce-managed VPC with PrivateLink. Then, all the data traffic flowing between your VPC and your Salesforce org is automatically routed through the connection.

Private Connect is also bi-directional: you can initiate both inbound and outbound traffic. With inbound connections, you can send traffic into Salesforce using the standard APIs. And with outbound connections, you can send traffic out of Salesforce via features like Apex callouts, External Services, and External Objects.

Private Connect is available for purchase as an add-on license. Read the Considerations documentation to see if you can add Private Connect to your org.

## Overview of Inbound and Outbound Connections with AWS

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85864e91">&nbsp;</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85864e93">Inbound</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85864e96">Outbound</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d85864e91 ">Description</td>

              <td data-label="Inbound" class="slds-cell-wrap" style="vertical-align:top;" headers="d85864e93 ">Data traffic flows from AWS to Salesforce</td>

              <td data-label="Outbound" class="slds-cell-wrap" style="vertical-align:top;" headers="d85864e96 ">Data traffic flows from Salesforce to AWS</td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d85864e91 ">Salesforce Prerequisites</td>

              <td data-label="Inbound" class="slds-cell-wrap" style="vertical-align:top;" headers="d85864e93 ">
                <a href="https://help.salesforce.com/articleView?id=domain_name_overview.htm&amp;type=5&amp;language=en_US" target="_blank">My Domain</a>
              </td>

              <td data-label="Outbound" class="slds-cell-wrap" style="vertical-align:top;" headers="d85864e96 ">
                <a href="https://help.salesforce.com/articleView?id=named_credentials_about.htm&amp;type=5&amp;language=en_US" target="_blank">Named Credentials</a>
              </td>

            </tr>
            <tr class="">
              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d85864e91 ">AWS VPC Prerequisites</td>

              <td data-label="Inbound" class="slds-cell-wrap" style="vertical-align:top;" headers="d85864e93 ">
                <ul>
                  <li>
                    <a href="https://aws.amazon.com/vpc/" target="_blank">VPC</a>
                  </li>

                  <li>
                    <a href="https://docs.aws.amazon.com/vpc/latest/userguide/endpoint-services-overview.html" target="_blank">VPC Endpoint</a>
                  </li>

                  <li>
                    <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zones-private.html" target="_blank">Route53</a>
                  </li>

                </ul>
              </td>

              <td data-label="Outbound" class="slds-cell-wrap" style="vertical-align:top;" headers="d85864e96 ">
                <ul>
                  <li>
                    <a href="https://aws.amazon.com/vpc/" target="_blank">VPC</a>
                  </li>

                  <li>
                    <a href="https://docs.aws.amazon.com/vpc/latest/userguide/endpoint-services-overview.html" target="_blank">VPC Endpoint Service</a>
                  </li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

- **[Establish an Inbound Connection with AWS](https://help.salesforce.com/s/articleView?id=xcloud.private_connect_inbound_aws.htm&release=264.0.0&type=5)**  
    An inbound connection allows you to send traffic into Salesforce from your AWS Virtual Private Cloud (VPC) using the standard APIs.
- **[Establish an Outbound Connection with AWS](https://help.salesforce.com/s/articleView?id=xcloud.private_connect_outbound_aws.htm&release=264.0.0&type=5)**  
    An outbound connection allows you to send traffic from Salesforce to your AWS Virtual Private Cloud (VPC) using Named Credentials.
- **[Considerations for Private Connect with AWS](https://help.salesforce.com/s/articleView?id=xcloud.private_connect_considerations.htm&release=264.0.0&type=5)**  
    Before provisioning an inbound or outbound connection with an AWS VPC (Virtual Private Cloud), check these considerations.