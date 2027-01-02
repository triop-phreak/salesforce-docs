---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53a598a1b649789e3fd3f78977d63bbb7e305fb4dcd9339c53488c1e3eb9985b
title: Regenerate a Secret Key
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-int/references/webhook-data-action-targets/c360a-api-regenerate-secret-key.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-int/references/webhook-data-action-targets/c360a-api-regenerate-secret-key.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3935019f6b7d25ebd6ee2a3a8c25635c457f88ecd4c585015c0d9b9037add2f7
products:
  - Data 360
---
# Regenerate a Secret Key

We recommend regenerating the secret key used in your webhook system at least every 12 months. After you regenerate a secret key, it takes up to 15 minutes to be effective. Until the new key is configured for use, validations at the webhook target fail.

1.  In Data Cloud, navigate to the Data Actions Target tab.

2.  Open your webhook-based data action target.

3.  Regenerate the secret key.

4.  Copy the secret key to your webhook system to validate the signature provided with payload.
