---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7551777b65f60f6995561c80eff174c12ff16acf953837e83d6ebe596a0b9f52
title: Test that user info exported from OM Standard to OM Plus
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_test_that_user_info_exported_from_om_standard_to_om_plus_242516.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_test_that_user_info_exported_from_om_standard_to_om_plus_242516.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07fad7203e8c39e7fa54492c7abbda9f439e99538fac135ba5fb4f0869909a37
description: After catalog synchronization is complete, you can check to see that a user has been exported to Order Management Plus.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Test that user info exported from OM Standard to OM Plus

After catalog synchronization is complete, you can check to see that a user has been exported to Order Management Plus.

1. Click Setup.
2. In the **QuickFind/Search**, field, type users.
3. From the search results, under Administration Setup > Manage Users, click **users**. The Admin Users page appears.
4. Click the Edit link beside a user name. The Edit page for that user appears.
5. Enter any necessary information and click Save.
6. Click the + tab, then click Sync Delta Objects. Click the Refresh icon.
7. Access the Vlocity XOM Administration page and click the Start button for SYNCHRONIZE CATALOG WITH OM PLUS. Wait for synchronization to complete.
8. From the Vlocity OM Plus Administration page, click Users and user profiles.
9. Click the Users tab, then click the user. The details page for that user appears.
10. Click the Parameters tab.

The user is synced to OM Plus. Any information you entered for the user on the Admin Users page should appear in the Parameters tab.