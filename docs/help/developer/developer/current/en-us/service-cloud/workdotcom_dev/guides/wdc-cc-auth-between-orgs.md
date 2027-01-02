---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc7255cf0b1f0667f93ee48154d1c0f6712f29272dbb4a3a2bbced73df12a381
title: Authenticate Between Work.com and Other Orgs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wdc-cc-auth-between-orgs.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-auth-between-orgs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9fa94e4fdf86cffb24faab9060fe848f0d71e5a489bbc09dde5ec6433bf2683
products:
  - Work.com
---

# Authenticate Between Work.com and Other Orgs

If Work.com has been installed in a new, dedicated org, but your solution must access the original org, you need a strategy for authenticating to the other org.

The following are recommended strategies for authenticating to another org.

Use the existing, original org as an identity provider. Use user authentication from the original org to log in to the Work.com org. Avoid creating replicated logins in the new Work.com org.

If the existing org is already using a different identity provider, you can either connect the Work.com org to the same identity provider, or connect the Work.com org to the existing org.

**See Also**  


-   [*Salesforce Help*: Configure SAML SSO Between Salesforce Orgs or Experience Cloud Sites](https://help.salesforce.com/articleView?id=experience.sso_between_multiple_orgs.htm&type=5)
