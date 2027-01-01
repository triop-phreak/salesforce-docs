---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ebce071bf819edd03d36d3c891472b65fa66fa68167e56bc6a276a1acb7f702
title: Use a Callout in the Catalog with OM Plus
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_use_a_callout_in_the_catalog_with_om_plus_239821.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_use_a_callout_in_the_catalog_with_om_plus_239821.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31a9c51b64aa2cd0d304bb4b8a7daba6326acb684872b5efbcb9ab6ebbedd6ec
description: Set up a new auto task implementation on the Systems page.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Use a Callout in the Catalog with OM Plus

Set up a new auto task implementation on the Systems page.

1. Configure a system as follows:
    1. Click +.
    2. Click Systems. The Systems page appears.
    3. Click New.
    4. Specify the System Name.
    5. Specify the URL as your Kubernetes service name.
    6. Click Save.
2. Configure a system interface as follows:
    1. Click +.
    2. Click System Interfaces. The System Interfaces page appears.
    3. Click New.
    4. Specify the System.
    5. Specify the System Interface Name.
    6. Specify Implementation as the target system endpoint. You can use the httpVerb parameter to indicate the method, such as PUT, GET, or POST.
    7. Click Save.
3. Configure a system instance as follows:
    1. From the Development Home page, click System Instances. The System Instances page appears.
    2. Create a new system instance.
    3. For **Object Type**, enter HTTP System Instance.
    4. For **Implements**, provide a reference to your system.