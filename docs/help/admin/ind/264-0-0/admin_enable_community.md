---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6b1ff7003609690c5fe75af55ce494862560ead934976c28c95b4895221bbc1
title: Enable Digital Experiences for Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_enable_community.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_enable_community.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f9f974f0b599ef03563b8d4749272f5520eef0126f856660e9cec3b3f31e32f
description: If you’re extending the Health Cloud console with Experience Cloud sites, the first step to set up a site is to enable digital experiences.
products:
  - Health
release: "264"
---
# Enable Digital Experiences for Health Cloud

If you’re extending the Health Cloud console with Experience Cloud sites, the first step to set up a site is to enable digital experiences.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Salesforce Experience Cloud provides the collaboration support for Health Cloud. Some of the collaborative features are available only when you enable Experience Cloud and create a site.

Experience Cloud lets care coordinators, patients, insurance plan members, and care teams collaborate in a private site. Although all Health Cloud users share the site, access to information is restricted through the security that surrounds each individual care plan. So a patient or member can only see information or communication related to his or her specific care plan.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Once you enable digital experiences, you can’t turn it off.

1. From Setup, enter Digital Experiences in the Quick Find box, then select **Digital Experiences** | **Settings**.
2. Select **Enable Digital Experiences**.
    
    Your digital experiences domain is shown. It includes your My Domain name in the format MyDomainName.my.site.com for production orgs.
3. Click **Save**, and make sure that you click **OK** on the confirmation message page to enable the Experience Cloud site.

#### See Also

- [Salesforce Help: Experience Cloud](https://help.salesforce.com/s/articleView?id=experience.networks_overview.htm&type=5&language=en_US)