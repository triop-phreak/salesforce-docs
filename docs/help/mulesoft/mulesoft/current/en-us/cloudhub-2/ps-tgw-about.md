---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: bebf4b16be208ffe1d182f04e896832dbd5cd6d033dae6942c580035cb06978d
title: Transit Gateway Attachments
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub-2/ps-tgw-about.md
canonical_url: https://docs.mulesoft.com/cloudhub-2/ps-tgw-about
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e65c8acd66d49d7ecfa62b558ea9758866665f8c6b152dfd9d9c490baee9b9e4
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
---
product: CloudHub 2.0
---

# Transit Gateway Attachments

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

AWS Transit Gateway acts as a cloud router in AWS, simplifying network access between private
spaces, on-premises data centers, and third-party software, while providing increased visibility and
control over the network. Transit gateways effectively merge your organization’s cloud resources and
on-premises datacenters into one network topology.

On CloudHub 2.0, you can take advantage of this network simplification by securely attaching your
private space to AWS Transit Gateway in your AWS account.

You can add multiple transit gateways to your Anypoint Platform organization. The number of transit
gateways you can add depends on the network connection entitlements available to your account.
Contact your MuleSoft account representative if you don’t know how many entitlements are associated
with your account.

To use transit gateway attachments, your private space and AWS Transit Gateway must be in the same
region.

![Transit Gateway Overview](/mulesoft/current/en-us/cloudhub-2/_images/ps-overview-tgw.png)

To attach your private space to your transit gateway, see
[Create a Connection to an External Network](https://docs.mulesoft.com/cloudhub-2/ps-create-configure#create-connection-to-external-network).

## Limitations

The following limits are governed by AWS limits:

- Maximum number of transit gateways per VPC

- Maximum number of VPCs that you can attach to a transit gateway

For information about limitations when attaching a VPC to a transit gateway, see
[Transit gateway attachments to a VPC](https://docs.aws.amazon.com/vpc/latest/tgw/tgw-vpc-attachments.html)
in the AWS documentation.

## See Also

- [What is a transit gateway?](https://docs.aws.amazon.com/vpc/latest/tgw/what-is-transit-gateway.html)
  in the AWS documentation

- [Transit gateway route tables](https://docs.aws.amazon.com/vpc/latest/tgw/tgw-route-tables.html)
  in the AWS documentation
