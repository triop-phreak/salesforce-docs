---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3717780e7e86faa47f7dacfd02d2f9c70f5fb79579ef401672ba2458954f5e80
title: Add a Private Network Route for Amazon MSK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/privateconnect/c360-a-private-connect-add-pnr-amazon-msk.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-private-connect-add-pnr-amazon-msk.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 636a41dcdc51bc091f6d37994718674666e5cbc502cb186f158c3d90109c68df
products:
  - Data 360
---
# Add a Private Network Route for Amazon MSK

Connect your Amazon Managed Streaming for Apache Kafka (MSK) data source and your Data 360 tenant with a dedicated network connection using Private Connect for Data 360. You can create a single connection to a specific instance regardless of how many Data 360 instances you have. Before setting up a connection for Amazon MSK, establish a private network route.

## Prerequisites

**note:** Available in: **All Editions** supported by Data 360. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&language=en_US&type=5).

| User Permissions Needed               |                                                                                                         |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| To create a Amazon MSK network route: | Data 360 Architect permission set OR Manage External Connections or Customize Application permissions |
| To administer an MSK environment:     | Amazon MSK account administrator                                                                        |

- The number of private network routes for a particular Amazon MSK connection per Data 360 functional domain (not per Data 360 org) is limited to one.
- You can configure a PNR to connect to an Amazon MSK instance, even if it isn't in the same region as your Data 360 tenant.
- See the Amazon Web Services (AWS) Data Blog section "Pattern 2: Front all MSK brokers with a single shared interface endpoint" for more information. [How Goldman Sachs builds cross-account connectivity to their Amazon MSK clusters with AWS PrivateLink](https://aws.amazon.com/blogs/big-data/how-goldman-sachs-builds-cross-account-connectivity-to-their-amazon-msk-clusters-with-aws-privatelink/).

## Steps

1. From the **App Launcher**, select **Data 360**.
2. From **Setup**, select **Data Cloud Setup**.
3. From **Data Cloud Setup**, expand **Admin Tools** and select **Private Connect**.
4. Click **New**.

   When the maximum number of licensed private network routes is reached, the New button doesn't appear.

5. On the Add Private Network Route page, select **Amazon MSK** and click **Setup**.
6. The Configure Amazon MSK Private Network Route page provides the principle ID, which identifies the Salesforce AWS environment where this private network route will be created.
7. Enter a route name. The route API name is auto-populated. You can't change the route name after you save it.
8. Go to the Amazon VPC Console by navigating to [https://console.aws.amazon.com/vpc/](https://console.aws.amazon.com/vpc/).
9. In the navigation pane, locate and choose Endpoint services.
10. Enter the Broker Endpoints. Broker endpoints are the addresses used to connect to your cluster. From your MSK cluster in the AWS Management Console, navigate to the client information section to display the broker endpoints. For more information, see [Get the bootstrap brokers using the AWS Management Console](https://docs.aws.amazon.com/msk/latest/developerguide/get-bootstrap-console.html).
11. Copy the value of the Principal Id field in the PNR, and use the AWS console to add it to the list of allowed principals for your endpoint service.
12. Click **Save**.

## After You Finish

Once your Private Connect connection is configured, allow a few minutes for it to become fully established before sending or receiving data.
