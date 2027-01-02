---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7ec14dddd9c2396e66fefc39787f4730d9853a0f5be8a900230c666368278b6
title: Create a Private Network Route for Amazon Redshift
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/privateconnect/c360-a-create-a-pnr-redshift.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-a-pnr-redshift.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c9d64d2172a3bd85e0bb6a22a9d1a89f42562135fa9f10c02deab3ccd909512
products:
  - Data 360
---
# Create a Private Network Route for Amazon Redshift

To enable federation connections, connect your Redshift data source and your Data 360 tenant with a dedicated network route using Private Connect for Data 360. Private Connect supports self-managed PrivateLink. Redshift-managed PrivateLink isn't currently supported.

## Prerequisites

**note:** Available in: **All Editions** supported by Data 360. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&language=en_US&type=5).

| User Permissions Needed                                |                                                                                                         |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| To create a Redshift network route                     | Data 360 Architect permission set OR Manage External Connections or Customize Application permissions |
| To administer an Amazon Web Services (AWS) environment | AWS account administrator                                                                               |

- Configure a PrivateLink endpoint service for your Redshift cluster.
- Verify the Security Group rules can accept traffic from the Network Load Balancer (NLB) created for this endpoint service.
- Verify that the target group is connected to the NLB so that the NLB knows where to route requests.
- Make sure that the security group associated with the NLB allows inbound traffic on port 5439 port.
- If your Redshift and Data 360 instances are in different regions, verify that the region of your Data 360 instance is selected under **Supported Regions**.
- The Data 360 virtual private cloud (VPC) endpoint ID and Data 360 DNS Name are available on the details page of the network route after it's provisioned. In some case you may need to modify your network policy to include the Data 360 VPC endpoint ID. An alternative method is to add the internal IP address range 10.0.0.0/8 to your network policy's allowed list. This reserved address range is specifically designated for private networks and allows traffic to originate from a wide range of private Data 360 IP addresses.

**note:** Private Connect isn't required to share data from Data 360 to Redshift.

See the AWS Big Data Blog series for more information:

- Part 1: For Data Federation, see [Harness Zero Copy data sharing from Salesforce Data 360 to Amazon Redshift for Unified Analytics](https://aws.amazon.com/blogs/big-data/harness-zero-copy-data-sharing-from-salesforce-data-cloud-to-amazon-redshift-for-unified-analytics-part-1/)
- Part 2: For Data Share, see [Zero Copy data sharing from Salesforce Data 360](https://aws.amazon.com/blogs/big-data/harness-zero-copy-data-sharing-from-salesforce-data-cloud-to-amazon-redshift-for-unified-analytics-part-2/)
- Part 3: For Private Connect for Data 360, see [Enhance Agentforce data security with Private Connect for Salesforce Data 360 and Amazon Redshift](https://aws.amazon.com/blogs/big-data/enhance-agentforce-data-security-with-private-connect-for-salesforce-data-cloud-and-amazon-redshift-part-3/)

## Steps

1. From the **App Launcher**, select **Data 360**.
2. From **Setup**, select **Data Cloud Setup**.
3. From **Data Cloud Setup**, expand **Admin Tools** and select **Private Connect**.
4. Click **New**.
5. Select **Redshift**, and click **Setup**.
6. For Step 1, add the Principal ID to your AWS VPC endpoint service:
   1. Copy the generated Principle ID.
   2. Go to your AWS account.
   3. Under Virtual private cloud, select **Endpoint services**.
   4. Select the check box next to the Service ID of the VPC endpoint service.
   5. On the Allow principals tab, click **Allow principals**.
   6. In the Principals section, paste the principal Amazon Resource Name (ARN) that you copied earlier.
   7. Click **Allow principals**.
7. In your AWS account, select the VPC endpoint service that you want to use to access your Redshift cluster.

   1. Under Virtual private cloud, select **Endpoint services**.
   2. Select the relevant endpoint service.
   3. Go to the Details tab and copy the Service name.

      The Service name is in the format of: `com.amazonaws.vpce.<region>.<account_ID>`

8. For Step 2, in the Configure Amazon Redshift Private Network Route page:

   1. Enter a name and an API name for the network route and the network API name.

      You can't change the route name after you save it.

   2. (Optional) Enter a description for the network route.
   3. Paste the name of your VPC endpoint service in the format: `com.amazonaws.vpce.<region>.<account_ID>`
   4. Click **Save**.

9. In the AWS VPC dashboard, accept the network connectivity request.

## After You Finish

The Data 360 VPC endpoint ID and Data 360 DNS Name are available on the details page of the network route after it's provisioned. In some case you may need to modify your network policy to include the Data 360 VPC endpoint ID.

When the network provisioning completes successfully, you can create a federated connection for Redshift. There can be a brief delay before you can create a federated connection or data share due to DNS configuration.
