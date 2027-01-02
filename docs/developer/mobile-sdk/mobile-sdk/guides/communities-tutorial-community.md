---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f15c61830553be19fa9c72d3b5b9c6105718f9a82ef514bee7d9956b8f466ecc
title: Create an Experience Cloud Site
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/communities-tutorial-community.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/communities-tutorial-community.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 874b4dd14b44724776133a2942bd4acaac8b5aaddf0919bcf281c318feba91cf
products:
  - Mobile App
---
# Create an Experience Cloud Site

Create an Experience Cloud site and a site login URL.

The following steps are fully documented at [Enable Digital Experiences](https://help.salesforce.com/apex/HTViewHelpDoc?id=networks_enable.htm) and [Create an Experience Cloud Site](https://help.salesforce.com/apex/HTViewHelpDoc?id=networks_creating.htm) in Salesforce Help.

1.  In Setup, enter `digital experiences` in the Quick Find box.

2.  If you don’t see **All Sites**:

    1.  Click **Settings**.

    2.  Select **Enable digital experiences**.

    3.  Enter a unique name for your domain name, such as `fineapps.<your_name>.force.com` for **Domain name**.

    4.  Click **Check Availability** to make sure the domain name isn’t already being used.

    5.  Click **Save**.

3.  From Setup, enter `digital experiences` in the Quick Find box, then select **All Sites**.

4.  Click **New Site**.

5.  Choose a template and name the new Experience Cloud site `FineApps Users`.

6.  For **URL**, type `customers` in the suffix edit box.

    The full URL shown, including your suffix, becomes the new URL for your Experience Cloud site.

7.  Click **Create Site**.
