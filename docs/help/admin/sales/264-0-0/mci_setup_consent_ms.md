---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 938f3f0a3e7881c8da49edaded1b3405f8a15dce21013012223be66e0927fe6f
title: Grant Consent to Salesforce Momentum App for Azure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mci_setup_consent_ms.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mci_setup_consent_ms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f43cdfb88c44aee068edca1724b880255dffe05ea095c3a8a6e9dd9cf7c0d070
description: Azure admins need to grant consent to the Salesforce Momentum application before users can perform setup operations.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Grant Consent to Salesforce Momentum App for Azure

Azure admins need to grant consent to the Salesforce Momentum application before users can perform setup operations.

1. Navigate to the [Salesforce admin consent page](https://login.microsoftonline.com/common/adminconsent?response_type=code&client_id=94253d21-07ad-4f9e-bfea-0e3586186a3a&resource=https://outlook.office365.com/&prompt=consent&state=unused&redirect_uri=https://www.salesforce.com).
2. Log in with your Azure admin account.
3. Click **Accept** on the prompt shown.

After consent is granted, login attempts from non-admin users to Momentum proceed with a normal login flow without admin approval.