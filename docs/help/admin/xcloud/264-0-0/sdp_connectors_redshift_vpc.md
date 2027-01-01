---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8281502ea57184a19205681747844492742fdf5e5b0537ebd4c2e9404334b23a
title: Amazon Redshift Private Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_connectors_redshift_vpc.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_redshift_vpc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 259b73284422e0f1258b8f8254b82c2a13a647ec433a836f30c5a7e92ee81f2d
description: Pull your data securely from Amazon Redshift by using the virtual private connection (VPC) for Redshift input connector for Salesforce Data Pipelines. To use the Amazon Redshift Private connector, you configure an outbound network connection, external credential, and named credential.
products:
  - Cross Cloud
release: "264"
---
# Amazon Redshift Private Connection

Pull your data securely from Amazon Redshift by using the virtual private connection (VPC) for Redshift input connector for Salesforce Data Pipelines. To use the Amazon Redshift Private connector, you configure an outbound network connection, external credential, and named credential.

## Prerequisites

- Requires [Salesforce Private Connect](https://help.salesforce.com/s/articleView?id=sf.private_connect_overview.htm&type=5&language=en_US).
- Salesforce Data Pipelines only supports Redshift VPC endpoint services. Redshift-managed VPC endpoints are not supported by Salesforce Private Connect. For more information on Redshift VPC endpoint services, see [Create a service powered by AWS PrivateLink](https://docs.aws.amazon.com/vpc/latest/privatelink/create-endpoint-service.html).
- In Amazon Redshift,
    - Create an EC2 target group using the Redshift VPC information and private node IP address.
    - Create an EC2 network load balancer using the Redshift VPC information and the target group.
    - Create a VPC endpoint service using the load balancer and Redshift VPC information. We recommend that you disable **Acceptance required** to prevent manual acceptance for connection requests to the service.
    - Make note of the VPC endpoint service name. The name is used in the Salesforce Private Connect setup and the outbound network connection.

For help with configuring this connection so that it’s consistent with your organization’s security requirements, contact your network security or IT department.

## Allowlist the Salesforce AWS Account for Redshift Private Connect

To verify your AWS account is on the allowlist for Salesforce private connect, see [Verify Salesforce AWS Account for Private Connect](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_private_allowlist.htm&release=264.0.0&type=5 "For your Snowflake, Redshift, or S3 private connector to work, verify your AWS account is listed as a Private Connect.").

## Create an Outbound Network Connection

To create an outbound network connection, see [Create the Outbound Network Connection](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_private_outbound_connection.htm&release=264.0.0&type=5 "Create a primary outbound network connection to support your Virtual Private Connection (VPC).").

## Create an External Credential and Principal Access

1. From Setup, in the Quick Find box, enter Named, and then select **Named Credentials**.
2. On the External Credentials tab, click **New**.
3. Enter a label and name.
4. For Authentication Protocol, select **No Authentication**.
    
    ![New external credentials screen showing entered connection name and label, and the no authentication option selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_connectors_redshiftvpc_external_credentials.png)
5. Save your external credential.

Add a principal to the external credential.

1. Open the new external credential
2. In the Principals section, click **New**.
3. Enter a parameter name and 1 for the sequence.
    
    ![New principal screen showing entered parameter name, sequence, and the named principal option selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_connectors_redshiftvpc_principal.png)

Now update your user profile with external credential principal access.

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Select the profile for the **Analytics Cloud Integration User**.
3. Click **Enabled External Credential Principal Access** at the top of the profile page.
4. Click **Edit** and add the principal parameter name.
5. Click **Save**.

Ensure your user has principal access.

1. From Setup, in the Quick Find box, enter Named, and then select **Named Credentials**.
2. On the External Credentials tab, select your credential, and click **Edit** for your external credential. Verify you see your user in the Principal Access section.
    
    ![Edit principal screen showing user access.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_connectors_redshiftvpc_principal2.png)

## Create a Named Credential

1. From Amazon Redshift, find the endpoint URL for your target cluster. The URL looks like `[cluster-name].[random-hash].[region].redshift.amazonaws.com`.
2. From Setup, in the Quick Find box, enter Named, and then select **Named Credential**.
3. On the Named Credentials tab, click **New**.
4. Enter a label and name.
5. For URL, enter https://\[cluster-name\].\[random-hash\].\[region\].redshift.amazonaws.com.
6. Select the external credential and outbound network connection that you created.
    
    ![New Named Credentials screen showing entered connection name and label, URL, and external credentials and outbound network connection values selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_connectors_redshiftvpc_named_credentials.png)
7. Save your named credential.

## Create a Redshift VPC Connection

1. On the Data Manager Connections tab, click **New Connection**.
2. Select **Private**, then the Redshift Private Connector, and click **Next**.
    
    ![The Select Connecter screen showing the Redshift Private Connector.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_connectors_redshiftvpc_select_connector.png)
3. Enter the connector settings.
    
    ![The Set Up Your Connection screen showing the required details entered.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/resources-global/analytics/images/bi_integrate_connectors_redshiftvpc_connection_setup.png)
4. To validate your settings and test the connection, click **Save & Test**. If the connection fails, Salesforce Data Pipelines shows possible reasons.

All settings require a value, unless otherwise indicated.

 
| Setting | Description |
| --- | --- |
| Connection Name | Use a name that lets you easily distinguish between different connections. |
| Developer Name | The API name is used in your recipes to reference data extracted through this connection. This name can’t include spaces. You can’t change the API name after you create the connection. |
| Description | Description of the connection for internal use. |
| Named Credential | The Name field from the named credential stored in your Salesforce org. |
| Username | Your Redshift cluster username, if any. |
| Password | Your Redshift cluster password, if any. |
| Schema | Your Redshift cluster schema name. |
| AWS Access Key ID | Your Redshift cluster access key id, if any. |
| AWS Secret Access Key | Your Redshift cluster secret access key , if any. |
| Master Symmetric Key | Optional setting for managing client-side encryption. You can connect to objects encrypted with customer master keys stored in the AWS Key Management Service or a customer-generated key in the 256-bit AES format. See Amazon’s documentation for details. |
| Cluster Node Type | Your Redshift cluster node type. |
| Number of Nodes in Cluster | The number of nodes in your Redshift cluster. |
| JDBC URL | Your Redshift cluster JDBC URL. |
| S3 Bucket Name | Your S3 bucket name, if any. |

Amazon Region Names  
| Region Name | Amazon Code |
| --- | --- |
| US East (Ohio) | us-east-2 |
| US East (N. Virginia) | us-east-1 |
| US West (N. California) | us-west-1 |
| US West (Oregon) | us-west-2 |
| Africa (Cape Town) | af-south-1 |
| Asia Pacific (Hong Kong) | ap-east-1 |
| Asia Pacific (Mumbai) | ap-south-1 |
| Asia Pacific (Osaka) | ap-northeast-3 |
| Asia Pacific (Seoul) | ap-northeast-2 |
| Asia Pacific (Singapore) | ap-southeast-1 |
| Asia Pacific (Sydney) | ap-southeast-2 |
| Asia Pacific (Tokyo) | ap-northeast-1 |
| Canada (Central) | ca-central-1 |
| China (Beijing) | cn-north-1 |
| China (Ningxia) | cn-northwest-1 |
| EU (Frankfurt) | eu-central-1 |
| EU (Ireland) | eu-west-1 |
| EU (London) | eu-west-2 |
| Europe (Milan) | eu-south-1 |
| EU (Paris) | eu-west-3 |
| EU (Stockholm) | eu-north-1 |
| Middle East (Bahrain) | me-south-1 |
| South America (Sao Paulo) | sa-east-1 |
| AWS GovCloud (US-East) | us-gov-east-1 |
| AWS GovCloud (US-West) | us-gov-west-1 |

For more information on Redshift connector considerations, see [Amazon Redshift Connection](https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_redshift_settings.htm&release=264.0.0&type=5 "Create a remote connection using the Amazon Redshift connector to sync data from Amazon Redshift to Salesforce Data Pipelines.").