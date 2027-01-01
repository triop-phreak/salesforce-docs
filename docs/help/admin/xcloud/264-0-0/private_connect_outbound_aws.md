---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2fed063967b5a1126a424e9a28138f4df0e305e599dd8b962a79ddf931c490a
title: Establish an Outbound Connection with AWS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/private_connect_outbound_aws.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.private_connect_outbound_aws.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a04e17b6453f4402df4a2d5d6cf264fccc9887accf857bf3d6a6ca3b7151ad6
description: An outbound connection allows you to send traffic from Salesforce to your AWS Virtual Private Cloud (VPC) using Named Credentials.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Establish an Outbound Connection with AWS

An outbound connection allows you to send traffic from Salesforce to your AWS Virtual Private Cloud (VPC) using Named Credentials.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

**Overview**

From the AWS Regions dropdown in the Private Connect Setup page, copy the IAM Role that corresponds to your AWS VPC region. In AWS, add the copied IAM Role to the Whitelisted Principals tab of the VPC Endpoint Service you want to connect to. Then, copy the Endpoint Service DNS Name, and use it to create an Outbound Connection in the Setup wizard within Salesforce. Provision the connection when you are ready to use it. Register your endpoint URL within a Named Credential, and reference the Outbound Connection using the new `OutboundNetworkConnection` field. All callouts from Salesforce using this Named Credential are routed through the private connection.

![pc\_setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/private_connect_setup.png)

1. From Setup, in the Quick Find box, enter Private Connect and select it.
2. To open a dropdown menu of the available regions, IAM Roles, and Service Names, click **AWS Regions**.
3. Find the region in which your VPC is hosted, and copy the corresponding **IAM Role**.
4. In the AWS Console, add the IAM Role to the Whitelisted Principals tab of your VPC Endpoint Service. This grants AWS access to the Salesforce-managed VPC.
5. After saving the Endpoint Service, copy the VPC Endpoint Service Name and the DNS Name of the Endpoint Service’s Network Load Balancer (NLB).
6. From the Private Connect Setup page, click **Create Outbound Connection**.
7. Select the **AWS PrivateLink** Connection Type.
8. Enter the Connection Name, Description, and the VPC Endpoint Service Name you copied in Step 5.
9. Save your changes. Your connection appears on the Outbound Connections list with the Status field as Unprovisioned.
10. Click the arrow under the Actions field that corresponds to your connection on the Outbound Connections list, and then click **Sync**.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_warning.png)
    
    Warning After the Status field changes to Ready, it can take an extra few minutes for the connection to be fully prepared for runtime callouts. Wait up to 5 minutes before making callouts.
11. Register your AWS VPC Endpoint Service Name as a Named Credential using the new OutboundNetworkConnection lookup field. Make sure that the hostname matches the certificate of the endpoint service.
    
    The URL should contain the VPC Endpoint Service DNS Name from Step 5 and the port of the destination service, separated by a colon. If your target group is attached to a port that is different than the default for the protocol, you must specify the port in the URL. AN HTTP URL defaults to Port 80 and an HTTPS URL defaults to port 443.

After you create an outbound connection, follow these tips to manage it properly.

- If you update a developer-controlled field of a private connection during a package upgrade, such as service name, endpoint ID, or region, you risk breaking the connection.
- If you make any external changes to a connection, sync the connection again in Salesforce to retrieve the latest status or catch runtime errors.
- If your Network Load Balancer (NLB) configuration includes security group rules to control traffic, we recommend that you don't apply these rules to traffic sent through AWS PrivateLink. See [Update the security groups for your Network Load Balancer](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-security-groups.html#update-security-group) in the AWS documentation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note The Status field is programmatically controlled. When it is Unprovisioned, the Actions field allows you to Edit, Provision, and Delete the connection. After you click Provision, the field automatically moves through the in-between states until it gets to Ready. When the status is Provisioned, the Actions field allows you to Edit, Sync, and Teardown the connection. Only connections with a Ready status can send traffic. These are the possible values for the Status field.

- `Unprovisioned`
- `Allocating`
- `PendingAcceptance`
- `PendingActivation`
- `RejectedRemotely`
- `DeletedRemotely`
- `TeardownInProgress`
- `Ready`