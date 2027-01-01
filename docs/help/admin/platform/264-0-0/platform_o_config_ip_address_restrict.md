---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e29091f66649237ab336f6f2cdbb8ad2cba696adfc1a5553dcd674b46a00bc0e
title: Configure IP Address Restrictions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_o_config_ip_address_restrict.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_o_config_ip_address_restrict.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ea12181d28d8356ceecddfd33c84d7ff3bfd763aa2877590f6d42eb02b56001
description: Master Admins can configure what IP addresses are allowed to access the Own Data Platform. Changes to Permitted IP settings affect all the regions in the account.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Configure IP Address Restrictions

Master Admins can configure what IP addresses are allowed to access the Own Data Platform. Changes to Permitted IP settings affect all the regions in the account.

Permitted IP settings are exclusively available to Master Admin and Admin users. Non-admin users do not have visibility into these settings. Admin users have read-only access, while Master Admin users can make modifications. Any Master Admin, regardless of their region, can implement changes. It is advised to designate a single Master Admin user for all regions within an account.

1. Click the Security icon to open the Security Page.
2. Scroll down to the Permitted IPs section.
3. To add an IP address, click Add. The Add Network options appears on the right of the screen.
4. Enter the IP Address to permit (in masked IPv4 format) and click Add. It will appear in the IP Address table at the bottom of the screen. You must enter a subnet mask. Calculate the subnet mask at: [http://www.aboutmyip.com/](http://www.aboutmyip.com/).
5. If you wish to convert an IP address range, the following tool is useful in determining the IPv4 conversions: [https://www.ipaddressguide.com/cidr](https://www.ipaddressguide.com/cidr). Use the IP Range To CIDR section to convert.
6. Your current IP will be flagged appropriately.
7. Once you’ve added all the IP addresses you want to permit, click the Enable permitted IPs toggle.
8. If your current IP address isn't one of the permitted IP addresses, the toggle will be disabled.
9. The Enable Permitted IPs message appears.
10. Click Enable.
11. The toggle will turn blue with a checkmark to confirm that only permitted IPs are now able to access the platform.

To remove an IP address, hover over the IP address and click on the Delete button that appears.

To disable the IP Restriction, click the Enable permitted IPs toggle. The Disable Permitted IPs List? message appears. Click Disable. The platform is now accessible from any IP address.