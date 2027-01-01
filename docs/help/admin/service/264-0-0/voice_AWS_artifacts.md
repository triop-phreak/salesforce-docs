---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5d7c0f060a0ade85a292fd0287b787dedaf67839e49a49eb951152bf0840537
title: Create AWS Artifacts for SCV
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_AWS_artifacts.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_AWS_artifacts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1128e89f64179c8ffa169145a40719ddb79195b19ef3b5d3ae0ab30710ea341
description: You must create the AWS artifacts before creating the contact center.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create AWS Artifacts for SCV

You must create the AWS artifacts before creating the contact center.

### Required Editions

This article applies to:

- Salesforce Voice with Partner Telephony from Amazon Connect (Voice manually integrated with your Amazon Connect instance by importing the contact center definition XML file)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

1. Provide a unique name of your choice for CallCenter Name. If you have a multi-org setup, make sure that a callCenter with the same name doesn’t exist in any other org.
2. If you’re using the Salesforce identity provider for SAML assertion, get the SAML metadata document from Salesforce and upload it to `<CustomerPrefereds3bucketPrefix>-scv-saml-metadata` S3 Bucket.![saml metadata document](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_saml_metadata.png)
    
    Note the uploaded object name, and use this name as the value for the SAMLFileInS3 parameter in BYOAIDPStack.yaml.
3. Execute TenantStack with the correct values for the input parameters. The value of the `S3BucketForScvResources` field must be `prod-byoa-scv-resources`, and that of `MpaId` must be 793525387755. The value of the `resourceOwner` tag must be `scv`.![SCVBYOATenantStack](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_byoatenantstack.png) ![tags](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_tenantstack_tags.png)
4. Execute `BYOAIDPStack` to create `SalesforceVoiceIDPStack`. The value of the `resourceOwner` tag must be `scv`. ![IDP Stack](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_idpstack.png)
5. Execute `ContactCenterStack` with the correct values for the input parameters. The value of the `S3BucketForScvResources` field must be `prod-byoa-scv-resources`, and that of `MpaId` must be 793525387755. The value of the `resourceOwner` tag must be `scv`. The `CallCenter` name must be the same as the one you have provided in step 1.![BYOA contact center stack](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/support_channels/images/voice/voice_cc_stack.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note The value of the S3BucketForScvResources field must be prod-byoa-scv-resources, and that of MpaId must be 793525387755.

The Salesforce release must support the contact center version. See [Salesforce Voice Contact Center Updates](https://orgcs.lightning.force.com/lightning/r/Knowledge__kav/ka0Hx000000c5DBIAY/view).