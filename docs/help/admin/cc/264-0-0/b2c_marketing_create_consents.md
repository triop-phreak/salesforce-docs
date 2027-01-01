---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d34822e481d118cbb4e1ac3dba0719e878bff728de1c6c9eedb72b531f8cf59
title: Create a Shopper Consent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_marketing_create_consents.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_marketing_create_consents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15d87560edada1225d91e1496c6450bdadb0fe8e286c96426000adc2c8667b4a
description: Directly connect with your B2C Commerce shoppers by getting permission to send marketing communications according to the terms that you outline in the consent request.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Shopper Consent

Directly connect with your B2C Commerce shoppers by getting permission to send marketing communications according to the terms that you outline in the consent request.

1. In the B2C Commerce navigation sidebar, select **Merchant Tools** | **Site** | **Online Marketing** | **Consent Management**.
2. On the Consents page, click **New Consent**.
3. Enter a unique name for the consent without spaces.
    
    You can use alphanumeric characters, hyphens, and underscores.
    
    After you save the name, you can't change it.
4. Set the Default Checkbox Status as checked or unchecked and set the consent as required or not.
    
    After you save the consent, you can't change these selections.
5. Set the consent as enabled or not.
6. Select a locale, and enter the text that explains the consent.
    
    This text appears next to the consent checkbox. You can also enter subtext that appears under the consent checkbox text.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)
    
    Important Each consent request displays only one checkbox, regardless of how many channels are associated with that consent. When a shopper checks the box, the consent applies to all the associated channels. Make sure that the checkbox text states which channels the consent applies to. For example, "I agree to receive updates via email and SMS." If you want separate checkboxes for each channel type, create a consent for each channel.
    
    If the site's locale has no matching locale text defined for the consent, the default text is displayed on the site. If there's no default or locale-specific checkbox text, the consent isn't displayed on the site.
7. Select which site pages are associated with this consent.
8. Select the communication channels that this consent supports.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)
    
    Important For SFRA storefronts, use E.164 format (for example, +14015552123) for SMS and WhatsApp phone numbers. If your storefront captures phone numbers in a local format, then B2C Commerce doesn't send the SMS or WhatsApp message due to a format mismatch.
9. Click **Save**.