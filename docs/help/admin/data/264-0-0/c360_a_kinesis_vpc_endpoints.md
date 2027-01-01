---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f4b24837020808914d1a1823512c482bf9fbee16c047b6049a79810a1ddc4ed
title: VPC Interface Endpoints for Amazon Kinesis Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_kinesis_vpc_endpoints.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_kinesis_vpc_endpoints.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3305cdf0a36e801b0f27789abe1c83e14c5fa11716dffb7c6b6956b3fdb43477
description: Data Cloud uses the VPC Endpoints listed here to communicate with Amazon Kinesis. If your security policy requires a strict network ACL (access control list), make sure to include these endpoints to your allowlists.
products:
  - Data 360
release: "264"
---
# VPC Interface Endpoints for Amazon Kinesis Connection

Data Cloud uses the VPC Endpoints listed here to communicate with Amazon Kinesis. If your security policy requires a strict network ACL (access control list), make sure to include these endpoints to your allowlists.

## AWS Kinesis VPC Endpoints Table

   
| SF Region Name | FD | AWS REGION | VPC ENDPOINT |
| --- | --- | --- | --- |
| prod20 | cdp1 | ilcentral1 | **vpce-0363080487845dc24** |
| prod3 | cdp1 | eucentral1 | **vpce-028d0b6b1ffc5afdc** |
| prod15 | cdp2 | eucentral2 | **vpce-0b946d9cfe96d0ba3** |
| prod16 | cdp1 | eunorth1 | **vpce-08f810630cdf8e278** |
| prod14 | cdp1 | apnortheast2 | **vpce-048a6da18d4771e0f** |
| prod1 | cdp5 | useast1 | **vpce-0e8ecaecae1eb95fa** |
| prod4 | cdp1 | apsoutheast2 | **vpce-0aca3c68eb174290c** |
| prod2 | cdp1 | apsouth1 | **vpce-0116b150bc9ad799c** |
| prod19 | cdp2 | eusouth1 | Not Available |
| prod14 | cdp2 | apnortheast2 | Not Available |
| prod2 | cdp2 | apsouth1 | **vpce-0f3bc6d2528fb158c** |
| prod1 | cdp2 | useast1 | **vpce-048ab13be9be19fb9** |
| prod17 | cdp1 | apsoutheast3 | **vpce-0f138258096605652** |
| prod13 | cdp2 | euwest2 | **vpce-069b10ec226d56124** |
| prod9 | cdp2 | apnortheast1 | **vpce-0339d3839e0e517dd** |
| prod22 | cdp1 | apnortheast3 | **vpce-06a6b108713ebd135** |
| prod1 | cdp1 | useast1 | **vpce-0e17b5a726bc27d8e** |
| prod11 | cdp2 | saeast1 | **vpce-07b9d6320fc857587** |
| prod12 | cdp1 | euwest3 | **vpce-02ee0bb3fd078596f** |
| prod15 | cdp1 | eucentral2 | **vpce-00c22c21987f12aa7** |
| prod1 | cdp3 | useast1 | **vpce-0c64c6cf6df7b1f31** |
| prod21 | cdp1 | useast2 | **vpce-04ceb94a5972ec782** |
| prod5 | cdp2 | uswest2 | **vpce-058614420bc1d542c** |
| prod10 | cdp1 | apsoutheast1 | **vpce-0f4101a1dbcc24fb3** |
| prod18 | cdp1 | mecentral1 | **vpce-0b3dcccf3a33ed1f2** |
| prod3 | cdp2 | eucentral1 | **vpce-08022f23639518c86** |
| prod4 | cdp2 | apsoutheast2 | **vpce-04f0a32c607ce6d41** |
| prod1 | cdp4 | useast1 | **vpce-051fac77d2db8550e** |
| prod5 | cdp3 | uswest2 | **vpce-0e5d2597fc8bcf078** |
| prod18 | cdp2 | mecentral1 | Not Available |
| prod9 | cdp1 | apnortheast1 | **vpce-0854197fe1b75462b** |
| prod5 | cdp1 | uswest2 | **vpce-0c467c13a3829c5ff /** |
| prod8 | cdp1 | cacentral1 | **vpce-0bd37a47de107a22a** |
| prod11 | cdp1 | saeast1 | **vpce-03f7de330163c66d6** |
| prod13 | cdp1 | euwest2 | **vpce-050dac8f371ff2a8a** |
| prod12 | cdp2 | euwest3 | Not Available |
| prod8 | cdp2 | cacentral1 | **vpce-0893ce41f87cf8441** |
| prod19 | cdp1 | eusouth1 | **vpce-0ba24ac6c79bdb9f9 /** |
| prod16 | cdp2 | eunorth1 | Not Available |