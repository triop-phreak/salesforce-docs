---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b587dd48eeb8a889077966f18b46bde0c26a2371777b5bf781d228c9d98e6ff
title: Shield Platform Encryption Compatibility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/cm_shield_platform_encryption_compatibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.cm_shield_platform_encryption_compatibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 549bad0cbfca460cec4654c26e652c64c4561600e8ecc0343937d0dbacdd19a5
description: Learn about shield platform encryption compatibility.
products:
  - Nonprofit
release: "264"
---
# Shield Platform Encryption Compatibility

Learn about shield platform encryption compatibility.

- **[Shield Platform Encryption Compatibility](https://help.salesforce.com/s/articleView?id=sfdo.cm_shield_platform_encryption_compatibility.htm&release=264.0.0&type=5)**  
    Provide extra protection to your sensitive information with Shield Platform Encryption.
- **[What is Shield Platform Encryption?](https://help.salesforce.com/s/articleView?id=sfdo.cm_shield_platform_encryption_compatibility.htm&release=264.0.0&type=5)**  
    Shield Platform Encryption is an add-on feature for Salesforce that allows you to encrypt your data at rest, rather than just during transmission over a network.
- **[Enabling Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=sfdo.cm_shield_platform_encryption_compatibility.htm&release=264.0.0&type=5)**  
    When using Shield Platform Encryption, be aware that you can't encrypt certain fields, particularly with SOQL queries and formulas.
- **[Known Limitations: Fields](https://help.salesforce.com/s/articleView?id=sfdo.cm_shield_platform_encryption_compatibility.htm&release=264.0.0&type=5)**  
    Learn the limitations of encrypting standard or custom fields.
- **[Known Limitations: Functionality](https://help.salesforce.com/s/articleView?id=sfdo.cm_shield_platform_encryption_compatibility.htm&release=264.0.0&type=5)**  
    Enabling encryption doesn't result in any known limitations on functionality.
- **[Resources](https://help.salesforce.com/s/articleView?id=sfdo.cm_shield_platform_encryption_compatibility.htm&release=264.0.0&type=5)**  
    Check out these resources to learn more about Shield Platform Encryption.

## Shield Platform Encryption Compatibility

Provide extra protection to your sensitive information with Shield Platform Encryption.

## What is Shield Platform Encryption?

Shield Platform Encryption is an add-on feature for Salesforce that allows you to encrypt your data at rest, rather than just during transmission over a network.

[Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_overview.htm&type=5&language=en_US) allows you to protect data in some standard fields, certain types of custom fields, files and attachments that are stored on the platform, and search indexes.

[Standard encryption](https://help.salesforce.com/s/articleView?id=platform.fields_about_encrypted_fields.htm&type=5&language=en_US) is included with your Salesforce licenses. Shield Platform Encryption requires an additional fee. The encryption type for standard encryption is 128-bit Advanced Encryption Standard, while Shield is 256-bit. Standard encryption provides an encrypted text field type, while Shield Platform Encryption can be applied to many different types of fields, files, attachments, and search indexes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/images/icon_note.png)

Note Shield Platform Encryption isn't for everyone. Consider the industry your organization works in, your regulatory requirements, contractual obligations, and internal policies before deciding to enable Shield Platform Encryption.

## Enabling Shield Platform Encryption

When using Shield Platform Encryption, be aware that you can't encrypt certain fields, particularly with SOQL queries and formulas.

## Known Limitations: Fields

Learn the limitations of encrypting standard or custom fields.

Read [General Shield Platform Encryption Considerations](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_considerations_general.htm&language=en_US) for more information.

You can't encrypt the Session Start field on the Service Session object, the Delivery Date field on the Service Delivery object, or the Application Date field on the Program Engagement object. You also can’t encrypt the Related ID field on the Client Note Relationship object, the Client ID and Photo File ID fields on the Contact object, or the Due Date field on the Action Item object.

## Known Limitations: Functionality

Enabling encryption doesn't result in any known limitations on functionality.

## Resources

Check out these resources to learn more about Shield Platform Encryption.

- [Shield Platform Encryption Trailhead](https://trailhead.salesforce.com/en/content/learn/modules/spe_admins)
- [Tradeoffs and Limitations of Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_considerations.htm&type=5&language=en_US)
- [Shield Platform Encryption Best Practices](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_best_practices.htm&type=5&language=en_US)
- [Strengthen Your Data’s Security with Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_overview.htm&type=5&language=en_US)
- [Shield Platform Encryption White Paper](https://www.salesforce.com/form/conf/platform/platform-encryption-architecture/?conf-redirect=true)
- [General Shield Platform Encryption Considerations](https://developer.salesforce.com/docs/atlas.en-us.securityimplguide.meta/securityimplguide/security_pe_considerations_general.htm)