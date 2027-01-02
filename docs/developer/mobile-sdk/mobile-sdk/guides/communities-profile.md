---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe872a9f6e14cde6b392c1a79efccb92ae93c62cbe940a99f26d74197f82f2e4
title: Set Up an API-Enabled Profile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/communities-profile.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/communities-profile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e36cfda910ea4236f92eb82abe4c1be6e980a0ea8053549dbb18f5d48affe256
products:
  - Mobile App
---
# Set Up an API-Enabled Profile

If you’re new to Experience Cloud sites, start by enabling digital experiences in your org. See [Enable Digital Experiences](https://help.salesforce.com/apex/HTViewHelpDoc?id=networks_enable.htm). When you’re asked to create a domain name, be sure that it doesn’t use SSL (`https://`).

To set up your Experience Cloud sie, see [Create an Experience Cloud Site](https://help.salesforce.com/apex/HTViewHelpDoc?id=networks_creating.htm). Note that you’ll define a site URL based on the domain name you created when you enabled digital experiences.

Next, configure one or more profiles with the API Enabled permissions. You can use these profiles to enable your Mobile SDK app for Experience Cloud site members. For detailed instructions, follow the tutorial at [Example: Configure an Experience Cloud Site For Mobile SDK App Access](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/communities-tutorial.md).

1.  Create a new profile or edit an existing one.

2.  Edit the profile’s details to select API Enabled under **Administrative Permissions**.

3.  Save your changes, and then edit your Experience Cloud site from Setup by entering `digital experiences` in the Quick Find box and then selecting **All Sites**.

4.  Select **Workspaces** next to the name of your site. Then click **Administration** | **Members**.

5.  Add your API-enabled profile to **Selected Profiles**.

Users to whom these profiles are assigned now have API access. For an overview of profiles, see [User Profiles Overview](https://help.salesforce.com/apex/HTViewHelpDoc?id=admin_userprofiles.htm) in Salesforce Help.
