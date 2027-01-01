---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d6ec819f927527e5f9ef64bcbdd901b5c8165b3814273b3d01e7621ee088971
title: Allow the Experience Cloud User to Run Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_allow_the_experience_cloud_user_to_run_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_allow_the_experience_cloud_user_to_run_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63db2c3e6f7a8d0ae19fce457ce84913ad931e2385426763f185c2c3c5c44c82
description: Grant the necessary general user permissions to ensure that the profile can execute the Tariff Comparison logic.
products:
  - Energy and Utilities
release: "264"
---
# Allow the Experience Cloud User to Run Flows

Grant the necessary general user permissions to ensure that the profile can execute the Tariff Comparison logic.

1. From Setup, in the Quick Find box, enter Profiles, and select **Profiles**.
2. Click the profile that you created, such as **Energy Utilities Sales Customer User**.
3. Click **Edit**.
4. Under **General User Permissions**, select these checkboxes.
    
    - Run Flows
    - View Product Catalog for Customer Community User
    - View Product Catalog via API for Customer Community User
5. Save your changes.