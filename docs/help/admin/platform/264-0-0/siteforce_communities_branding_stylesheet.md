---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 669baa7301204f531d8e6dffc539883dfa7fca113f69a0c40d492ce5be438eae
title: View the CommunityBranding Style Sheet
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_communities_branding_stylesheet.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_communities_branding_stylesheet.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3974fcac19d252b0dd0c4c09396c54f8a42d429c4cf3d6ecdf1577a62b4c6228
description: The CommunityBranding style sheet contains a set of branded styles from your community.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# View the CommunityBranding Style Sheet

The CommunityBranding style sheet contains a set of branded styles from your community.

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

Community branding options, such as headers, footers, and page colors, are set from the **Administration** | **Branding** section on the Experience Management page.

To see the Community styles in the CommunityBranding style sheet, on the Site.com Overview tab, click Style Sheets, and click the CommunityBranding style sheet. The Community styles are listed on the left. To see the code for the style sheet, click **Edit Style Sheet Code**.

A total of fourteen Community class styles are provided. The default contents of the style sheet:

```
.brandZeronaryBgr {
	background-color: {!Network.zeronaryColor} !important;
}
.brandZeronaryFgr {
	color: {!Network.zeronaryComplementColor} !important;
}
.brandPrimaryBgr {
	background-color: {!Network.primaryColor} !important;
}
.brandPrimaryFgr {
	color: {!Network.primaryComplementColor} !important;
}
.brandPrimaryBrd2 {
	border-color: {!Network.primaryComplementColor} !important;
}
.brandPrimaryFgrBrdTop {
	border-top-color: {!Network.primaryComplementColor} !important;
}
.brandPrimaryBrd {
	border-top-color: {!Network.primaryColor} !important;
}
.brandSecondaryBrd {
	border-color: {!Network.secondaryColor} !important;
}
.brandSecondaryBgr {
	background-color: {!Network.secondaryColor} !important;
}
.brandTertiaryFgr {
	color: {!Network.tertiaryComplementColor} !important;
}
.brandTertiaryBgr {
	background-color: {!Network.tertiaryColor} !important;
	color: {!Network.tertiaryComplementColor} !important;
	background-image: none !important;
}
.brandTertiaryBrd {
	border-top-color: {!Network.tertiaryColor} !important;
}
.brandQuaternaryFgr {
	color: {!Network.quaternaryComplementColor} !important;
}
.brandQuaternaryBgr {
	background-color: {!Network.quaternaryColor} !important;
}
```

#### See Also

- [Create Branded Pages Overview](https://help.salesforce.com/s/articleView?id=platform.siteforce_communities_branding_map.htm&release=264.0.0&type=5 "When you create a Community site, Salesforce automatically creates a Site.com site and associates it with your community.")
- [Create Branded Pages from the Community Template](https://help.salesforce.com/s/articleView?id=platform.siteforce_communities_branding_template.htm&release=264.0.0&type=5 "Site.com Community sites include a branded template that you can use to create community site pages.")