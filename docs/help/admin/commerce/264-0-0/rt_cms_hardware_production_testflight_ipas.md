---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01eb7bea663815b3eb09f75314b3c54742dc011d976d73e522f306a1bf11c980
title: Using Production TestFlight IPAs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_production_testflight_ipas.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_production_testflight_ipas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38eb1ff657a66054e30a5f9f1a5e642d9a24ddd921577f143af17fd56e5cbc21
description: Sign IPAs with your own credentials in Point of Sale before distributing them to stores. Use an MDM provider to share the application or use TestFlight to test with both internal and external users.
products:
  - Commerce
release: "264"
---
# Using Production TestFlight IPAs

Sign IPAs with your own credentials in Point of Sale before distributing them to stores. Use an MDM provider to share the application or use TestFlight to test with both internal and external users.

Salesforce’s engineering team generates the IPA and shares it via the file share. The archive is built as an Adhoc export and saved to a directory.![The IPA distribution method selection screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_pos_adhoc_export.png)

Customers using this method download the IPA, and re-sign the IPA with their enterprise distribution certificate and profile. They can then distribute the application through their choice of MDM provider.

## Testing via TestFlight (App Store Connect)

The POS build is shared with ‌customers via emails in App Store Connect. The TestFlight builds are shared externally with the group of emails. This allows the email holders to install and run the POS app and sign off for production.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Merchants are advised to avoid using noncorporate email IDs for TestFlight. If multiple devices are used with the same email ID, you can create nonmerchant accounts specifically for TestFlight purposes.

## Create the IPA and Upload to TestFlight

The first step is for the developer to create a production build for testing. This is done with XCode Archiving. Only developers can perform this step.![The Create Production Build screen in XCode Archiving](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_upload_ipa_testflight.png)

## Share with TestFlight Users

Testflight has two types of users, internal and external. Internal users automatically get access to the build whenever a new build is uploaded. External users can only get the builds that Apple approves.![The test user sharing screen in the PS POS.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_share-with_testflight_users.png)

‌Testflight users will be able to install the app and complete the UAT and functional testing.

## Best Practices

Before sharing the build with external users and customers for UAT purposes, the engineering team recommends these best practices:

- Create a group for the customer and include all the emails in the group. You can easily share a version with all the users in the group. This avoids mismatches among build releases.
- If you're unsure about the release to share, check with the engineering team on the correct version of the build.
- Include yourself in the group and verify that the build is fully functional before sharing it with customers. This avoids zero-day hiccups often related to new features or CMS configurations.

## Pen Testing

To make sure no security vulnerabilities can be exploited by a malicious user, an IPA can be provided for penetration testing (pen test). Salesforce maintains a record of all delivered builds both internally and to its customers. Reach out to your Salesforce representative if you want to conduct a pen test.