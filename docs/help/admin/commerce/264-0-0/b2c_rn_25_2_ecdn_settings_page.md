---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f71bb82deda157794cc1d566fe1eaba83ae61af76e444f81c129ef4ee1a51c18
title: Enhance eCDN Settings for Clearer Certificate Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_2_ecdn_settings_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_2_ecdn_settings_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7bbb3c220267af0a9f5ea441bf7d97b2842925016dc820a58b0481d9cb0f9814
description: The Business Manager eCDN Settings page is improved to clearly distinguish between hostnames with and without custom hostname certificates, reducing customer confusion and improving usability.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Enhance eCDN Settings for Clearer Certificate Management

The Business Manager eCDN Settings page is improved to clearly distinguish between hostnames with and without custom hostname certificates, reducing customer confusion and improving usability.

**How:** In Business Manager, select **Administration** | **Global Preferences** | **Feature switches**. Then select the Granular Replication feature switch.

**Why:** The update addresses the common issue of customers being unsure about the need to upload custom hostname certificates. By clearly indicating the status of each hostname, users can manage their eCDN settings more effectively and avoid unnecessary steps.

**How:** Administrators and users can access the updated eCDN settings page in Business Manager. The new columns displays the status of each hostname and its certificate, making it easier to identify which hostnames require custom certificates.

New Columns

- Hostname Status: This column displays the status of the hostname.
- Certificate Status: This column displays the status of the custom hostname certificate.

Status Indicators

- Active: The hostname will be marked as "Active" only if there is a custom hostname certificate uploaded and verified.

- Other Statuses: The columns will reflect the appropriate status based on the presence and verification of the custom hostname certificate

Production, Staging, and Development BM Configurable

- New Status and Expires On columns show for proxy zones only. These columns show the certificate and hostname status for the current hostnames.
- The Remove Zone button appears in production BM for legacy zones that have completed the legacy to proxy zone migration. In staging and development BM, the button is labeled Migration Completed.
- A duplicate hostnames bug is resolved when a hostname is added to multiple Sites Aliases files.

![New Business Manager eCDN Settings page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/b2c_commerce_release_notes/images/b2c_rn_ecde_settings_page.png)