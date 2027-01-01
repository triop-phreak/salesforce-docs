---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2132633be0696611ee618ccdd857e97171ff8ccc49d5e8693debdb967178f095
title: Account Manager 1.41.0
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/account_manager_rn_1_41_0_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_1_41_0_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff73a2fcd63e915f23e959b4ad1ce71fdb28ff7a432e29fa2a1f4ad2ac7575f1
description: "The B2C Commerce Account Manager 1.41.0 is available on August 14, 2024. This release delivers:"
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Account Manager 1.41.0

The B2C Commerce Account Manager 1.41.0 is available on August 14, 2024. This release delivers:

- Security Fixes
- Bug Fixes

- **[Improve Administrator Invitation Transparency with User Details](https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_improve_admin_invitation_transparency.htm&release=264.0.0&type=5)**  
    We have made an improvement to the email notification process for user invitations in customer Orgs. With the new enhancement, email notifications now include the username of the person inviting a new admin, increasing transparency and aiding in the quick identification of responsible parties.
- **[Track API Client Activity with Last Authentication Date](https://help.salesforce.com/s/articleView?id=commerce.account_manager_rn_track_api_client_last_authentication_date.htm&release=264.0.0&type=5)**  
    The Account Manager API Client Detail page now displays the last authenticated date for API clients. This date represents the last time an API client successfully used valid credentials to acquire an access token. This enhancement allows administrators to monitor API client activity and pinpoint any inactive API clients. As a security best practice, Salesforce recommends disabling API clients that aren’t in use. In our ongoing efforts to enhance security, we’re planning to remove API Clients that haven’t authenticated in the last 6 months.