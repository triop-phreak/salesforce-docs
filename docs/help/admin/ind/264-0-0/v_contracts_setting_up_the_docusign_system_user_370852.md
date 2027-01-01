---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25dbc4d50ef2c25d946b8249a87e5e5188e325ec71f6f161bec24919f70a83e1
title: Setting Up the DocuSign System User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_setting_up_the_docusign_system_user_370852.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_setting_up_the_docusign_system_user_370852.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f3d79f9121f36ad8e9c2e772663fea4df72a2a905a6e7db41ab4bd5d8a503f9
description: Each customer must have its own DocuSign account. The account may include multiple DocuSign users. Among the users, one is the Vlocity CLM API user. The DocuSign integration uses the DocuSign Send On Behalf Of (SOBO) feature. A single user in an account can authenticate for other account members.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Setting Up the DocuSign System User

Each customer must have its own DocuSign account. The account may include multiple DocuSign users. Among the users, one is the Vlocity CLM API user. The DocuSign integration uses the DocuSign Send On Behalf Of (SOBO) feature. A single user in an account can authenticate for other account members.

For more information, see the [DocuSign REST API Reference Guide](https://docs.docusign.com/esign/).

To set up the DocuSign system user:

1. Go to the **Omnistudio DocuSign Setup** tab.
    
    ![DocuSign set up page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_docusignadmin.jpg)
2. Enter the **Email address** and **Password** for Vlocity CLM user.
3. Select the **DocuSign Environment**.
4. Click **Log In**.
    
    Logging in issues a call to DocuSign to get Vlocity CLM user credentials and store them for future API calls.