---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06209f7003a1008189c0ecdf990b0a1a124f7138ec40964c1662de248cef389a
title: Use Omnistudio with Education Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_considerations_for_using_omnistudio_with_education_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_considerations_for_using_omnistudio_with_education_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8aa6b8034005c14a79bc27488d68abe66fae38003ad35ab832b6952d5465917f
description: Get prepared to use Omnistudio with Education Cloud.
products:
  - Education
release: "264"
---
# Use Omnistudio with Education Cloud

Get prepared to use Omnistudio with Education Cloud.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97597e78">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97597e81">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97597e78 ">To use Omnistudio with Education Cloud:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d97597e81 ">
              <p>Education Cloud Full Access </p>
              <p>AND</p>
              <p>OmniStudio Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio User</p>
            </td>

          </tr>
        </tbody>
      </table>

## Omnistudio Prerequisites for Education Cloud

Get ready to use Omnistudio in Education Cloud.

Before you customize the application form, make sure that you complete the prerequisites.

1. [Learn about and turn on Omnistudio Standard Designer](https://help.salesforce.com/s/articleView?id=xcloud.os_designers_common.htm&language=en_US).
2. [Assign the Omnistudio Admin permission set licenses to yourself](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_permission_sets_licenses.htm&language=en_US).

We also recommend that you use these resources to learn the basics of Omnistudio, Omniscripts, Omnistudio Data Mappers, and Integration Procedures.

- [Trailhead: OmniStudio Basics](https://trailhead.salesforce.com/content/learn/modules/omnistudio-basics)
- [Omnistudio Documentation](https://help.salesforce.com/s/articleView?id=sf.os_omnistudio.htm&language=en_US)
- [Omnistudio Data Mappers](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_dataraptors_45587.htm&language=en_US)
- [Omnistudio Integration Procedures](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_integration_procedures_48334.htm&language=en_US)

To test Omnistudio in an existing sandbox, either refresh the sandbox to add Omnistudio licenses to the sandbox, or [match production and sandbox licenses without a sandbox refresh](https://help.salesforce.com/s/articleView?id=000386961&language=en_US).

## Omnistudio Components for Education Cloud

Access the descriptions, relationships, and use cases for the Omnistudio components that are used in Education Cloud.

For descriptions and use cases of the Omniscripts, Flexcards, Data Mappers, and Integration Procedures, download [Education Cloud Omnistudio Components](http://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/Education_Cloud_Omnistudio_Components.xlsx).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_important.png)

Important Clone the Education Cloud Omnistudio components that you want to use, even if you don't intend to customize them.

## Omnistudio and Translations

Some labels aren't translated due to technical limitations.

See [Omnistudio](https://help.salesforce.com/s/articleview?id=sf.os_omnistudio.htm).

## Troubleshoot Omniscript Errors

If you get an error message that says that an Omniscript is not working, deactivate and then reactivate the Omniscript.

1. In the App Launcher, find and select **Omniscripts**.
2. In the Omniscripts list, select the Omniscript that was mentioned in the error message.
3. Click **Deactivate Version**.
4. After the Omniscript is deactivated, click **Done**.
5. Click **Activate Version**.
6. After the Omniscript is activated, click **Done**.