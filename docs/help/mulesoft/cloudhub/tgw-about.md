---
product: CloudHub
---

# Transit Gateway Attachments

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

AWS Transit Gateway acts as a cloud router in AWS, simplifying network access between VPCs,
on-premises data centers, and third-party software, while providing increased visibility and control
over the network. Transit gateways effectively merge your organization’s cloud resources and
on-premises datacenters into one network topology.

On CloudHub, you can take advantage of this network simplification by securely attaching Anypoint
Virtual Private Cloud (VPC) to AWS Transit Gateway in your AWS account.

You can add multiple transit gateways to your Anypoint Platform organization. The number of transit
gateways you can add depends on the network connection entitlements available to your account.
Contact your MuleSoft account representative if you don’t know how many entitlements are associated
with your account.

## Limitations

The following values are governed by AWS limits:

- Maximum number of transit gateways per VPC

- Maximum number of VPCs that you can attach to a transit gateway

For information about limitations when attaching a VPC to an AWS transit gateway, see
[Transit gateway attachments to a VPC](https://docs.aws.amazon.com/vpc/latest/tgw/tgw-vpc-attachments.html)
in the AWS documentation.

## See Also

- [Attach to Transit Gateways](tgw-attach-arm)

- [What is a transit gateway?](https://docs.aws.amazon.com/vpc/latest/tgw/what-is-transit-gateway.html)
  in the AWS documentation

- [Transit gateway route tables](https://docs.aws.amazon.com/vpc/latest/tgw/tgw-route-tables.html)
  in the AWS documentation
