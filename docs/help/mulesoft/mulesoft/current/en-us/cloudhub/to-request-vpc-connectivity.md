---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e67b76a14d6c4d4c8fe75caa4141d2a8a097eeca356afb7c2b3759574ca138f8
title: Request Anypoint VPC Connectivity to Your Network
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub/to-request-vpc-connectivity.md
canonical_url: https://docs.mulesoft.com/cloudhub/to-request-vpc-connectivity
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a70bfe4f6979009f79ab5fcdcc99b0d4b677ea8254aa91455f954bedae8eee83
description: MuleSoft Documentation Site
products:
  - CloudHub
latest: true
---
---
product: CloudHub
---

# Request Anypoint VPC Connectivity to Your Network

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The process for requesting or updating Anypoint Virtual Private Cloud (Anypoint VPC) connectivity to
your network depends on the connectivity method you use: IPsec, transit gateway attachments, VPC
peering, or AWS Direct Connect.

> [!NOTE] The SLA for provisioning an Anypoint VPC connection is five business days after MuleSoft
> Support receives and approves your completed Anypoint VPC discovery form.

## Configure IPsec VPN Connections

As of November 2018, MuleSoft Support no longer creates new VPN connections. For all new VPNs, you
must follow the self-service steps in [Create an Anypoint VPN](https://docs.mulesoft.com/cloudhub/vpn-create-arm).

To update _existing_ IPsec VPN connections that were created by MuleSoft Support before November
2018:

1.  Download the [Anypoint VPC discovery form](https://docs.mulesoft.com/cloudhub/_attachments/VPC-form-v9.5-template.xlsx).

    This form requires Microsoft Excel 2007 or later (with macros enabled).

2.  For each VPC connection to update, complete and submit a separate Anypoint VPC form:

    1.  Complete all fields in the **Overview** and **IPSec** tabs.

        To avoid processing delays, ensure that you complete all fields on both tabs.

    2.  Open a Support ticket and submit your completed form.

The MuleSoft Support team updates the VPN configuration using the details provided in the Anypoint
VPC discovery form. Support updates your ticket to notify you when your request is complete.

## Configure Transit Gateway Attachments

To configure transit gateway attachments, follow the self-service steps in
[Attach to Transit Gateways](https://docs.mulesoft.com/cloudhub/tgw-attach-arm).

## Configure VPC Peering Connections

Because MuleSoft does not support inter-region peering, both VPCs must reside in the same region.

To request new or update existing VPC peering connections:

1.  Download the [Anypoint VPC discovery form](https://docs.mulesoft.com/cloudhub/_attachments/VPC-form-v9.5-template.xlsx).

    This form requires Microsoft Excel 2007 or later (with macros enabled).

2.  For each VPC peering connection, complete and submit a separate Anypoint VPC form.

    You must complete the Anypoint VPC discovery form for both new connections and for updates to
    existing configurations.

    1.  Complete all fields in the **Overview** and **VPC Peering** tabs.

        To avoid processing delays, ensure that you complete all fields on both tabs.

    2.  Open a Support ticket and submit your completed form.

The MuleSoft Support team creates or updates the VPC peering connection request using the details
provided in the Anypoint VPC discovery form. Support updates your ticket to notify you when your
request is complete.

## Configure Direct Connect Connections

For Direct Connect high availability architecture, prerequisites, and failover behavior, see
[Direct Connect High Availability](https://docs.mulesoft.com/cloudhub/vpc-connectivity-methods-concept#direct-connect-high-availability).

To request new or update existing Direct Connect (DX) connections:

1.  Establish DX connections to your AWS account or your partner’s AWS account.

2.  Create either a virtual interface (VIF) or a hosted connection with the MuleSoft Account ID.

3.  Download the [Anypoint VPC discovery form](https://docs.mulesoft.com/cloudhub/_attachments/VPC-form-v9.5-template.xlsx).

    This form requires Microsoft Excel 2007 or later (with macros enabled).

4.  For each DX connection, complete and submit a separate Anypoint VPC form.

    You must complete the Anypoint VPC discovery form for both new connections and updates to
    existing configurations.

    1.  Complete all fields in the **Overview** and **Direct Connect** tabs.

        To avoid processing delays, ensure that you complete all fields on both tabs.

    2.  Open a Support ticket and submit your completed form.

The MuleSoft Support team accepts the VIF or connection request. Support updates your ticket to
notify you when your request is complete.

## See Also

- [Anypoint VPC Connectivity Methods](https://docs.mulesoft.com/cloudhub/vpc-connectivity-methods-concept)

- [Anypoint VPN](https://docs.mulesoft.com/cloudhub/vpn-about)
