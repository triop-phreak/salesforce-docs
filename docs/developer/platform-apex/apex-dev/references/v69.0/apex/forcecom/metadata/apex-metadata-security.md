---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c01768a93ee2b5351e3e719bdce1324268585acbefe7ec4ab48d4db125728a1
title: Security Considerations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/forcecom/metadata/apex-metadata-security.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-metadata-security.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1060795c18710d248a3411a7fcab307da1e366daacccacef263334b13f328ea4
products:
  - Salesforce Platform
---

# Security Considerations

Be aware of security considerations when using Apex to access metadata.

Generally, Apex classes installed in the subscriber org can access any public, supported metadata type or component in the subscriber org. Protected metadata, such as a custom metadata type that’s been marked protected, can only be accessed by Apex classes in the same namespace as the protected metadata.

Additionally, for managed packages, if the managed package isn’t approved by Salesforce via security review, Apex classes in the package can’t access public or protected metadata unless the **Deploy Metadata from Non-Certified Package Versions via Apex** org preference is enabled. This preference, located under **Setup** | **Apex Settings**, must be enabled if admins or developers are installing managed packages that haven’t passed security review for app testing or pilot purposes.

For deployments, because `Metadata.Operations.enqueueDeployment()` uses asynchronous Apex, queued deployment jobs and deployment callbacks are counted as asynchronous jobs in the current org. Queued deployment jobs and callbacks are subject to governor limits. See [Lightning Platform Apex Limits](https://developer.salesforce.com/docs/platform/apex-dev/limits/apex-gov-limits.md). To preserve service function, we limit the number of Metadata API deployments originating from Apex that can be enqueued at a time. See [Limit on Enqueued Deployments from Apex](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/enqueued-apex-deployments.htm).

Apps that access metadata via Apex must notify users that the app can retrieve or deploy metadata in the subscriber org. For installs that access metadata, notify users in the description of your package. You can write your own notice, or use this sample:

`This package can access and change metadata outside its namespace in the Salesforce org where it’s installed.`

Salesforce verifies the notice during the security review. For more information, see the [ISVforce Guide](https://developer.salesforce.com/docs/atlas.en-us.packagingGuide.meta/packagingGuide/security_guidelines.htm).
