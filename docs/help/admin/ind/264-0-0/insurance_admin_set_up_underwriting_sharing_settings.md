---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c365e8840e3e373e5aca3b7dd0519873e95ad694ceac63e636330675810bd56a
title: Configure Sharing Rules for Customer Community Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_set_up_underwriting_sharing_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_underwriting_sharing_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67cccdaac69c906e7422d93762fb0ec14cdf9e08ae32ba9319a728c0de02f289
description: Sharing rules give customer community users access to records that are relevant for using underwriting rules.
products:
  - Insurance
release: "264"
---
# Configure Sharing Rules for Customer Community Users

Sharing rules give customer community users access to records that are relevant for using underwriting rules.

1. From Setup, in the Quick Find box, find and select **Sharing Settings**.
2. Click **Edit**.
3. Now set these object values for the default internal access and default external access:
    
      
    | object | default internal access | default external access |
    | --- | --- | --- |
    | Stage Transition Underwriting Evaluation | Public Read & Write | Public Read & Write |
    | Underwriting Rule Group | Public Read Only | Public Read Only |
4. Save your changes.