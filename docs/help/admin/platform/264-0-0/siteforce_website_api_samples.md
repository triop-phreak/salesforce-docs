---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d29decc6cc4094a68ffbb79aa456feaa26978a54937042b3db2840bd1d29213
title: Sample Package.xml Files
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_website_api_samples.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_website_api_samples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68d7941d2c27495d77e364de36a71299f1666fa43940a9d37169eefdc0ef1cdf
description: Here are some sample Site.com package.xml files.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Sample Package.xml Files

Here are some sample Site.com package.xml files.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available for purchase in: <strong>Enterprise</strong>, <strong>Performance</strong>, and
              <strong>Unlimited</strong> Editions
            </p>
            <p style="margin-bottom:0;">Available (with limitations) in:
              <strong>Developer</strong> Edition
            </p>
          </td>

        </tr>
      </tbody>
    </table>

Here is a sample package.xml file for a Site.com site.

```markup
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>xyzsite</members>
        <name>SiteDotCom</name>
    </types>
    <version>30.0</version>
</Package>
```

Here is an example of a package.xml for a Salesforce Communities site. The package also includes a Guest User Profile.

```markup
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>xyzsite</members>
        <name>CustomSite</name>
    </types>
    <types>
        <members>xyzsite</members>
        <name>Network</name>
    </types>
    <types>
        <members>xyzsite1</members>
        <name>SiteDotCom</name>
    </types>
    <types>
        <members>xyzsite Profile</members>
        <name>Profile</name>
    </types>
    <version>30.0</version>
</Package>
```