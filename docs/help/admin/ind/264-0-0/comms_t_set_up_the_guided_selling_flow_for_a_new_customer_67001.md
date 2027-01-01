---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 17c3b99dfb85ef0b8549d46958e5865f9a37f6c86838ccd2d27a1bc6797373f8
title: Set Up the Guided Selling Flow for a New Customer in Multiplay Subscription Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_set_up_the_guided_selling_flow_for_a_new_customer_67001.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_set_up_the_guided_selling_flow_for_a_new_customer_67001.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44d47e38d05d0f85bff2a8ce14423eb148c67497ecc7256df61f0f08636bb103
description: To set up the guided selling flow for a new customer, you must configure the Vlocity Action for the Interaction Launcher.
products:
  - Communications
release: "264"
---
# Set Up the Guided Selling Flow for a New Customer in Multiplay Subscription Management (Managed Package)

To set up the guided selling flow for a new customer, you must configure the Vlocity Action for the Interaction Launcher.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

1. Go to Vlocity Action.
2. Find and click the **New Customer** action.
3. Edit the target URL by entering your Salesforce org URL upto “lightning” followed by “/n/Add\_New\_Customer”. For example:
    
    ```
    https://b2cq3-msm-prod-238-os-off-org.lightning.force.com/lightning/n/Add_New_Customer
    ```
4. Click **Save**.