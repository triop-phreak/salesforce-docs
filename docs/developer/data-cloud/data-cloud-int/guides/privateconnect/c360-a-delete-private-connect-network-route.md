---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f06f70be899d8d589fc18631c4849a3a937bbb9b0e9432fc912f1afdd0d643e8
title: Delete a PNR
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/guides/privateconnect/c360-a-delete-private-connect-network-route.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-delete-private-connect-network-route.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7aeb8f9384f3cb11657839cb14c8e5c8a328db4cddec289f7f26bd6c1a759642
products:
  - Data 360
---
# Delete a PNR

You can delete a private network route that isn't used in a data stream.

## Prerequisites

**note:** Available in: **All Editions** supported by Data 360. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&language=en_US&type=5).

| User Permissions Needed   |                                                                                                         |
| ------------------------- | ------------------------------------------------------------------------------------------------------- |
| To delete a network route | Data 360 Architect permission set OR Manage External Connections or Customize Application permissions |

Make sure that the network route isn't used by any data streams. If a data stream is using the route, you can update the data stream to use a different route.

## Steps

1. In Data Cloud Setup, under External Integrations, click **Private Connect**.
2. For the network route that you want to delete, click the down arrow and select **Delete**.
3. Confirm that you want to delete the network route.

   After you delete the network route in Data 360, the endpoint connections entry from your VPC endpoint service is also deleted.
