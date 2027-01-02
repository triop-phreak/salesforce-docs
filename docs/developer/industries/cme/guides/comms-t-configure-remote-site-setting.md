---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1a679f7812860e07e8b4b28d951547e9f1b2976ebfd8355f380cca2a5bab695
title: Configure Remote Site Setting
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme/guides/comms-t-configure-remote-site-setting.md
canonical_url: https://developer.salesforce.com/docs/industries/cme/guide/comms-t-configure-remote-site-setting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49272553af24d0ebd63a21a18e66f9160cf4e5cc72cf76b1d2ce0201d0e23a2f
products:
  - Industry Solutions
---
# Configure Remote Site Setting

To update the cache when you are using an off-platform solution, you need to configure a remote site setting.

1.  From Setup, in the **Quick Find** box, enter `Remote Site`.

2.  Click Remote Site Settings.

3.  Click New Remote Site.

4.  Add the following remote site details:

    - **Name**: `DCGCacheMigration`

    - **Remote Site URL**: The URL for the external system.

    - **Active**: True

5.  Click Save.

    For example:

    ![Configure Remote Site Setting](https://developer.salesforce.com/docs/media/migrate_cache_remote_site.png)
