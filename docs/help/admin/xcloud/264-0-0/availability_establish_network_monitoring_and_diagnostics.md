---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bbc718141105fb651724cdef46dcf91d8bc65fa561de1c38b19d55e01e98bc5
title: Establish Network Monitoring and Diagnostics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/availability_establish_network_monitoring_and_diagnostics.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.availability_establish_network_monitoring_and_diagnostics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 823c921ffba505334dc84dffcdd040a199c11d81377db25f2540f832c0d88e69
description: Consider monitoring and diagnostic solutions that monitor and alert you to network issues that could affect availability.
products:
  - Cross Cloud
release: "264"
---
# Establish Network Monitoring and Diagnostics

Consider monitoring and diagnostic solutions that monitor and alert you to network issues that could affect availability.

It’s possible your users access your Salesforce org from different network connections around the globe, such as a privately managed corporate network or a personal home network. These networks can have server or firewall settings that could impact a user’s access to your org.

- Engage your network team to monitor and assist with triaging potential network issues.
- If users in a particular geographic location continue to experience performance issues despite networking monitoring, consider a separate Salesforce org in a location closer to those users. Alternatively, contact your Salesforce account team to discuss other possible options.
- If your users can’t access or have a significant performance issue with your org while connected to your corporate network, run basic diagnostics by testing the org on a different network. This test can help quickly determine if it’s a performance issue with Salesforce or your corporate network.