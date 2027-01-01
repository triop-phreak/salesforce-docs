---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc26d779d2677a1df9970f90853d7a69067427abbeb2fed3cc663eb68f16635f
title: Use Real-Time Validation for Attributes in the Working Cart (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_esm_use_real_time_validation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_esm_use_real_time_validation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0637e8f3f3d48279076c0b39cbd6accfc41a585102b91012bc38df5cd88ead4
description: Use the Real-Time validation to instantly validate product attributes, with the option to either include or defer pricing calculations.
products:
  - Communications
release: "264"
---
# Use Real-Time Validation for Attributes in the Working Cart (Managed Package)

Use the Real-Time validation to instantly validate product attributes, with the option to either include or defer pricing calculations.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions |

Standard user permissions that grant the ability to access the Enterprise Sales App and modify quotes are required.

Before you begin, ensure that Real-Time Pricing and Validation is turned on in the working cart settings.

1. Modify the product configurations and attributes in the working cart.
    
    - Real-Time Validation with Instant Pricing - Validate attributes and see updated price in real-time.
    - Real-Time Validation with Deferred Pricing - Validate attributes but delay pricing calculations until you click **Run Pricing**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
        
        Note Validation runs automatically after each modification, as configured. If an attribute change causes an error, the error message is shown immediately.
2. Review the error message and correct the product configuration that caused the error.
3. After the error is resolved and when no new errors appear, proceed by clicking **Add to location**.