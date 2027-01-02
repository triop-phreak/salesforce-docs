---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9cbf16c8f210e5c22e6c98961eaf759c4dc912dca821ee9f1be01956a8f5c3af
title: Using Scratch Orgs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-scratch-org.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-scratch-org.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7bd216f1fd14df6ad8842887efb473a0cf7f7de7eba35f916bc364b29efa2261
products:
  - Service Cloud Voice
---

# Using Scratch Orgs

When developing your managed package, we recommend using a scratch org. The scratch org is a source-driven and disposable deployment of Salesforce code and metadata.

A scratch org is fully configurable, so developers can emulate different Salesforce editions with different features and preferences. You can share the scratch org configuration file with other team members so you all have the same basic org in which to do your development.

The scratch org definition file contains the configuration values that determine the shape of the scratch org. To enable Salesforce Voice Partner Telephony features in a scratch org, specify “ServiceCloudVoicePartnerTelephony” in the features field in your scratch org definition. Add a quantity value (between 1–50) when you add the ServiceCloudVoicePartnerTelephony scratch org feature. To learn more about all of the supported features, see [Scratch Org Features.](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_scratch_orgs_def_file_config_values.htm#sfdx_dev_scratch_orgs_def_file_config_values)

**note:** To learn more about scratch orgs and the Salesforce Developer Experience (DX), see [How Salesforce Developer Experience Changes the Way You Work](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_intro.html).

**See Also**  


-   [*Salesforce DX Developer Guide:* Scratch Org Features](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_scratch_orgs_def_file_config_values.htm)

