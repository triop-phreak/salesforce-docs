---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9d7f1ed24dd723954eae3af110f6c883b561a529ac37e49edca3e4bb4b7538a
title: Establish an Inbound Connection with AWS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/private_connect_inbound_aws.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.private_connect_inbound_aws.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9200f7b4480103eb49e1afe30bc69f440b096364b8ab163f2dafc7f9a2a8e60a
description: An inbound connection allows you to send traffic into Salesforce from your AWS Virtual Private Cloud (VPC) using the standard APIs.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Establish an Inbound Connection with AWS

An inbound connection allows you to send traffic into Salesforce from your AWS Virtual Private Cloud (VPC) using the standard APIs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Overview

From the AWS Regions dropdown in the Private Connect Setup page, copy the Service Name that corresponds to your AWS VPC region. In AWS, use the Service Name to create an Endpoint for your VPC. Then, use the VPC Endpoint ID of the newly created Endpoint to create an Inbound Connection in the Setup wizard. Use Route53 as a private Hosted Zone to map your VPC to your Salesforce My Domain so that all traffic is redirected over the connection. Provision the connection when you’re ready to use it and continue to call the standard Salesforce APIs.

![Private Connect Setup page showing AWS regions and inbound and outbound connections.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/private_connect_setup.png)

1. From Setup, in the Quick Find box, enter Private Connect, and then select **Private Connect**.
2. To open a dropdown menu of the available regions, IAM Roles, and Service Names, click **AWS Regions**.
3. Find the region in which your VPC is hosted and copy the corresponding **Service Name**.
4. In the AWS Console, create an Endpoint using the Service Name you copied in Step 3 for your VPC.
5. After saving the Endpoint, copy the VPC Endpoint ID and the IP address from the Subnet of your Endpoint.
6. From the Private Connect Setup page, click **Create Inbound Connection**.
7. Select the **AWS PrivateLink** Connection Type.
8. Enter the Connection Name, Description, and the VPC Endpoint ID you copied in Step 5.
9. Save your changes. Your connection appears on the Inbound Connections list with the Status field as Unprovisioned.
10. In the AWS Console, create a private Hosted Zone with your My Domain name and the VPC ID that matches the location of the endpoint. Create a Record Set for the Hosted Zone that includes your My Domain name and the IP address of your Endpoint Subnet from Step 5.
    
    To ensure that your Hosted Zone and Record Set are configured properly, perform an `nslookup` of your My Domain from your VPC. Make sure it matches the Record Set entry in the Hosted Zone and not the public Salesforce IP.
11. From the Private Connect Setup page, click the arrow under the Actions field that corresponds to your connection on the Inbound Connections list. Click **Sync**.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_warning.png)
    
    Warning After the Status field changes to Ready, it can take an extra few minutes for the connection to be fully prepared for runtime callouts. Wait a few minutes before making callouts.
    
    To view details about the inbound connection, such as its allocated source IP addresses, click the connection name. Use these IP addresses to further [protect your Salesforce org.](https://help.salesforce.com/s/articleView?id=xcloud.private_connect_inbound_aws.htm&release=264.0.0&type=5)

After you create an inbound connection, follow these tips to manage it properly.

- If you update a developer-controlled field of a private connection during a package upgrade (service name, endpoint ID, or region) you risk breaking the connection.
- If you delete an inbound connection in Salesforce, you must delete the endpoint in AWS as well.
- If you make any external changes to a connection, sync the connection again in Salesforce to retrieve the latest status or catch runtime errors.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note The Status field is programmatically controlled. When it’s Unprovisioned, the Actions field allows you to Edit, Provision, and Delete the connection. After you click Provision, the field automatically moves through the in-between states until it gets to Ready. When the status is Provisioned, the Actions field allows you to Edit, Sync, and Teardown the connection. Only connections with a Ready status can send traffic. The following are the possible values for the Status field:

- `Unprovisioned`
- `Allocating`
- `PendingAcceptance`
- `PendingActivation`
- `RejectedRemotely`
- `DeletedRemotely`
- `TeardownInProgress`
- `Ready`

Use Source IP Addresses For Added Security

The Source IP Address Ranges table on an inbound connection’s detail page lists the IP addresses allocated to the connection.

![Inbound connection page in Setup with source IP list highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/private_connect_sourceip.png)

These IP address ranges are allocated by the Salesforce-managed VPC in your cloud provider, such as AWS. The IP addresses are unique to your inbound connection and don’t change after you provision it. Use them to add more protection to your Salesforce org. Here are some examples.

- Define a list of IP addresses that users can log in from without receiving a login challenge.
- Restrict the IP addresses that users can access Salesforce from to only certain ranges.
- Let Salesforce Authenticator automatically verify identities based on trusted IP addresses only.
- Monitor and view the user session information about Private Connect users, including their source IP address.
- View the login history of Private Connect users, including their source IP address.
- Control login access at the user level by specifying a range of allowed IP addresses on a user’s profile.
- Restrict access to trusted IP address when using the OAuth web server flow.

#### See Also

- [Modify Session Security Settings](https://help.salesforce.com/s/articleView?id=xcloud.admin_sessions.htm&type=5&language=en_US)
- [View User Session Information on the Session Management Page](https://help.salesforce.com/s/articleView?id=xcloud.security_user_session_info.htm&type=5&language=en_US)