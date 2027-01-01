---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 445e475d7eb8a8b692cca576bb22521e888b1a0559321352ea5ef189b570438c
title: Configure a Hostname Alias
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configuring_hostname_alias.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_hostname_alias.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2af23aafe591fe9ed982404f98f53b50e05b71a4415845ad079573e4c9c2c74f
description: A hostname alias is required to create short, meaningful URLs for external search engines to index. Assign at least one hostname alias that is the current hostname on which the B2C Commerce instance is running.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure a Hostname Alias

A hostname alias is required to create short, meaningful URLs for external search engines to index. Assign at least one hostname alias that is the current hostname on which the B2C Commerce instance is running.

You can also create a simpler alias that reflects your store or brand name. Putting a simple Page URL in the alias list, such as "www.mystore.com", enables users to get to the storefront without typing in the full Salesforce B2C Commerce URL, such as:

`http://www.mystore.com/on/demandware.store/Sites-MYS-Site/default`.

Ideally, the long URL is only visible to search engines if someone posts a link containing the long URL.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)

Important If you don't assign an alias to your site, enabling search-friendly URLs causes the storefront to show a 404 error for all URLs besides the Welcome page.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **SEO & Discoverability** | **Aliases**.
2. On the Aliases page, create a set of hostname alias rules.
3. To test that your rules are valid JSON, we recommend that you test them against a debugging tool. Remember to remove any comments from your mapping files and use colons (:) instead of equal signs (=) to separate property and value.
    
    Site URL aliases files are instance-specific, so site URL aliases are individually managed for each instance (Development, Staging, and Production). Because each instance has its own aliases file, these files are not included in data replication. This makes sure that a data replication of `Site URL Management` doesn't overwrite URL alias settings on Production with the Staging configuration.
    
    Individually edit the site URL aliases on each instance (Development, Staging, Production) to have the same aliases on all instances.
4. When you are satisfied that your alias file is valid, copy it into the editor and click **Apply**.