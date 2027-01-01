---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8556d8d2248ed3431f3f536e1a06fb127ea2f4a5b047f9cdf56f5c81cc1d2d2f
title: Partitioned Cookie Explicit Expiry Mode
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rn_b2c_rn_partitioned_cookie_explicit_expiry_mode.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rn_b2c_rn_partitioned_cookie_explicit_expiry_mode.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c68eeeadeb037f7ecbea88aa9cf44aae1816fa39b434dfa576d04442461bbaa9
description: Admins can now use the new Partitioned Cookie Explicit Expiry Mode to control if an expired partitioned cookie is sent for an existing partitioned cookie.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Partitioned Cookie Explicit Expiry Mode

Admins can now use the new Partitioned Cookie Explicit Expiry Mode to control if an expired partitioned cookie is sent for an existing partitioned cookie.

Admins can set the toggle to one of these values:

- **None**–An expired partitioned cookie isn’t sent and hence doesn’t clear the existing partitioned cookies. This state represents the behavior of the B2C Commerce 24.1 release.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)
    
    Note If the Partitioned Cookies Toggle is enabled and disabled, this setting can result in issues.
- **Compatible Clients**–The default value. If the user agent of the client (browser) is Chromium (Chrome, Edge, and Opera), The expired partitioned cookie is sent.
- **All**–Always sends the expired partitioned cookie. Use this setting if enabling and disabling the partitioned cookies caused issues. For example, with login, iOS Apps, and the like.

**How:** Use the Partitioned Cookies Explicit Expiry Mode feature toggle for these conditions.

- If after the Partitioned Cookies toggle is enabled, the toggle is disabled and you experience issues with expired partitioned cookies.
    - Set Partitioned Cookies Explicit Expiry Mode to All.
- If you observe any issues with apps or any other non-browser clients receiving duplicate cookies
    - Set Partitioned Cookies Explicit Expiry Mode to None.