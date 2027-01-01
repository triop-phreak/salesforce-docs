---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 24ad012330503bb6d4bc5c28ab85707be4eb294cd8e0f21a5ee3fd2e9c3ec8a8
title: EFSTA Cloud EFR for Point of Sale
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_fiscalization_efsta_cloud_efr_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_efsta_cloud_efr_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0866b45fb59be0b3e97423a69244020ea16db6ebdf478c522e701ae285c26fed
description: EFSTA (Electronic Fiscal Standards Association) Cloud EFR (Electronic Fiscal Register) is a cloud-hosted fiscal register that records, signs, and reports every Point of Sale transaction. A Cloud EFR ensures that each transaction meets local tax authority requirements in France, Germany, and Austria.
products:
  - Commerce
release: "264"
---
# EFSTA Cloud EFR for Point of Sale

EFSTA (Electronic Fiscal Standards Association) Cloud EFR (Electronic Fiscal Register) is a cloud-hosted fiscal register that records, signs, and reports every Point of Sale transaction. A Cloud EFR ensures that each transaction meets local tax authority requirements in France, Germany, and Austria.

Point of Sale connects to EFSTA Cloud EFR using an API key and secret that you get from EFSTA. For authentication details, see the [EFSTA documentation](https://docs.efsta.eu/efr/).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important Only EFSTA employees create Cloud EFRs. To order a Cloud EFR, contact your EFSTA Anypoint Partner Manager.

Before you configure EFSTA Cloud EFR in Point of Sale CMS, gather this information:

- EFSTA Cloud API Key: Issued for Cloud EFR access, found in the EFSTA Portal under country-specific company properties.
- EFSTA Cloud API Secret: The OAuth authentication credential that EFSTA provides with the API key.
- Tax ID: Your tax identification number, such as a VAT number, SIRET, or Steuernummer.

France, Germany, and Austria each have additional requirements beyond the API key, secret, and tax ID.

 
| Country | Additional Requirements |
| --- | --- |
| France | A 14-digit SIRET establishment identifier and a NAF business activity classification code. |
| Germany | Confirm with EFSTA that Fiskaly TSE (Technical Security Element) is active on the Cloud EFR. Fiskaly TSE assigns automatically to a new POS terminal or register the first time it sends a transaction to EFR. |
| Austria | Confirm with EFSTA that PrimeSign/A-Trust signing and FinanzOnline registration are in place on the Cloud EFR before cutover. |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important If you're moving from a Salesforce-hosted EFR instance to EFSTA Cloud EFR in Austria, work with EFSTA to review existing stores and terminals registered with FinanzOnline. The same store and terminal numbers send data to Cloud EFR.

EFSTA Cloud EFR uses the OAuth 2.0 client credentials flow for authentication. For authentication details, see the [EFSTA documentation](https://docs.efsta.eu/efr/).

Complete organization and company setup on the [EFSTA Portal](https://portal.efsta.net/), with help from the EFSTA team if needed. Choose an organization structure that fits your business.

**Parent Organization, Child Organization, and Company Structure**

![Diagram of a parent organization with a child organization and a company beneath it.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_fiscalization_cloud_efr_parentsorg.png)

**Flatter Company Structure**

![Diagram of a flatter company structure with companies directly under a single organization.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_fiscalization_cloud_efr_flatterorg.png)

- **[Set Up EFSTA Cloud EFR in Point of Sale CMS](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_efsta_cloud_efr_setup.htm&release=264.0.0&type=5)**  
    Configure Point of Sale CMS to connect to EFSTA (Electronic Fiscal Standards Association) Cloud EFR (Electronic Fiscal Register) with the credentials EFSTA provides. Then verify the connection with a test transaction.
- **[EFSTA Cloud EFR Resources for Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_efsta_cloud_efr_resources.htm&release=264.0.0&type=5)**  
    This table provides links to the EFSTA (Electronic Fiscal Standards Association) portal, country-specific documentation, downloads, and support contacts for setting up and maintaining EFSTA Cloud EFR (Electronic Fiscal Register).