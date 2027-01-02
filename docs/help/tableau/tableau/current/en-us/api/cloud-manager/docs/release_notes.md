---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 217bca7a316f408c8939ce8cd0de0ceadd89b9af9823500bfcea6595ee278ea0
title: Tableau Cloud Manager (TCM) Release Notes
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/cloud-manager/docs/release_notes.md
canonical_url: https://help.tableau.com/current/api/cloud-manager/en-us/docs/release_notes.html
source_site: help.tableau.com
content_type: documentation
content_hash: a219cc80212daedd4ecdb64f4a4e597a9f2329871a7dbb7d32e60fdbeaec938e
description: Documentation for the Tableau Cloud Manager
---
# Tableau Cloud Manager (TCM) Release Notes

  

#### Table of Contents

- [December 2026 updates](#december-2026-updates)
- [November 2026 updates](#november-2026-updates)
- [October 2026 updates](#october-2026-updates)
- [August 2026 updates](#august-2026-updates)
- [July 2026 updates](#july-2026-updates)
- [June 2026 updates](#june-2026-updates)
- [May 2026 updates](#may-2026-updates)
- [February 2026 updates](#february-2026-updates)
- [December 2025 updates](#december-2025-updates)
- [August 2025 updates](#august-2025-updates)
- [March 2025 updates](#march-2025-updates)
- [January 2025 updates](#january-2025-updates)
- [December 2024 updates](#december-2024-updates)
- [Fall 2024: TCM REST API release](#fall-2024-tcm-rest-api-release)

### December 2026 updates

The following updates were made available in December 2026:

- [Update unified access token configuration](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Authentication-Methods/operation/updateUatConfiguration) - if you omit `enabled`, the configuration now keeps its current status instead of being turned on. To turn on a disabled configuration, set `enabled` to `true`.
- [Create SAML configuration](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Single-Sign-on-Methods/operation/createSamlConfiguration), [Update SAML configuration](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Single-Sign-on-Methods/operation/updateSamlConfiguration), [Create or update OIDC configuration](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Single-Sign-on-Methods/operation/createOrUpdateOIDCConfiguration), [Get OIDC configuration](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Single-Sign-on-Methods/operation/getOIDCConfiguration) - the `allowEmbeddedAuthentication` property is deprecated. Values sent in requests are ignored, and values returned in responses should be ignored. Instead, use the **Default Authentication for Embedded Views** setting on the **Settings** > **Authentication** page in Tableau Cloud, which takes precedence.

### November 2026 updates

The following methods were made available in November 2026:

#### [Admin profile methods](https://help.tableau.com/current/api/cloud-manager/en-us/references/index.html#tag/Admin-Profile-Methods)

- [List admin profile capabilities](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Admin-Profile-Methods/operation/listAdminProfileCapabilities)
- [Create admin profile](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Admin-Profile-Methods/operation/createAdminProfile)
- [List admin profiles](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Admin-Profile-Methods/operation/listProfiles)
- [Delete admin profile](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Admin-Profile-Methods/operation/deleteProfile)
- [Get admin profile](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Admin-Profile-Methods/operation/getProfile)
- [Update admin profile](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Admin-Profile-Methods/operation/updateProfile)
- [Add admin profile to sites](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Admin-Profile-Methods/operation/assignSites)
- [Delete admin profile from sites](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Admin-Profile-Methods/operation/unassignSites)
- [List sites with admin profile](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Admin-Profile-Methods/operation/listSites)
- [Assign users to admin profile](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Admin-Profile-Methods/operation/assignUsers)
- [Delete users from admin profile](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Admin-Profile-Methods/operation/unassignUsers)
- [List users with admin profile](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Admin-Profile-Methods/operation/listUsers)
- [List admin profiles for site](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Admin-Profile-Methods/operation/listProfilesForSite)

#### [Integration methods](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Integration-Methods)

- [Register client app](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Integration-Methods/operation/createOAuthClientConfiguration)
- [List client apps](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Integration-Methods/operation/getOAuthClientConfigurations)
- [Update client app](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Integration-Methods/operation/updateOAuthClientConfiguration)
- [Delete client app](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Integration-Methods/operation/deleteOAuthClientConfiguration)
- [Generate new client app secret](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Integration-Methods/operation/rotateOAuthClientSecret)

### October 2026 updates

The following methods and updates were made available in October 2026:

- [Add user to tenant](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/User-Methods/operation/createUserWithMultiRole) and [Update user](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/User-Methods/operation/modifyUserWithMultiRole) - added language implications for site invitation email notifications. Also updated to include Dutch language (NL\_NL) support, which was added in February 2025 (Tableau Cloud 2025.1).

### August 2026

The following update was made available in August 2026:

- [Unified Access Tokens](https://help.tableau.com/current/api/cloud-manager/en-us/docs/unified_access_tokens.html) topic - updated prerequisites, step 2, and step 3 to improve usability.

### July 2026 updates

The following methods and updates were made available in July 2026:

#### Platform Data methods

- [Platform Data](https://help.tableau.com/current/api/cloud-manager/en-us/docs/platform_data.html) topic - updated the topic to include entity snapshots and examples.

Added new methods:

- [Get entity snapshots for site](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Platform-Data-Methods/operation/getEntitySnapshotForSite)
- [List entity snapshots for site](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Platform-Data-Methods/operation/getSiteEntitySnapshotListForSite)

#### Capacity methods

Added new capacity types (Visualizations and Pulse digests) for tenants licensed with the capacity-based model:

- [List capacities](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Capacity-Methods/operation/getCapacities)
- [Update capacities](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Capacity-Methods/operation/updateCapacities)
- [List capacity metrics for tenant](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Capacity-Methods/operation/getPaginatedMetricsForTenant)
- [List capacity metrics for sites](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Capacity-Methods/operation/getScrolledMetricsForSite)
- [Get capacity metrics for site](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Capacity-Methods/operation/getMetricsForSite)

### June 2026 updates

The following updates were made available in June 2026:

- [List capacities](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Capacity-Methods/operation/getCapacities) and [Update capacities](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Capacity-Methods/operation/updateCapacities) - Removed support for suspended sites.
- [Update capacities](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Capacity-Methods/operation/updateCapacities) - Added troubleshooting section for update capacity errors.
- [List tenant sites](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Site-Methods/operation/getSites) and [Get site](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Site-Methods/operation/getSite) - Added `disasterRecoveryStatus`, which displays cross-region continuity. This capability is currently in pilot.

### May 2026 updates

The following methods were made available in May 2026:

#### [Capacity methods](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Capacity-Methods)

- [List capacity metrics for tenant](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Capacity-Methods/operation/getPaginatedMetricsForTenant)
- [List capacity metrics for sites](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Capacity-Methods/operation/getScrolledMetricsForSite)
- [Get capacity metrics for site](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Capacity-Methods/operation/getMetricsForSite)
- [Update capacities](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Capacity-Methods/operation/updateCapacities)

### February 2026 updates

The following updates were made available in February 2026:

- [UATs with Tableau Bridge](https://help.tableau.com/current/api/cloud-manager/en-us/docs/authentication.html#uats-with-tableau-bridge) section - About unified access token (UAT) support for Tableau Bridge (Linux) sign-in.
- [Platform Data API](https://help.tableau.com/current/api/cloud-manager/en-us/docs/platform_data.html) topic - An overview of the platform data API capabilities in TCM, the benefits, how to sign in, and example workflows to improve monitoring of your Tableau Cloud deployment.
- Added Postman collection references to each method’s landing page.

### December 2025 updates

The following methods and updates were made available in December 2025:

- [Unified Access Tokens](https://help.tableau.com/current/api/cloud-manager/en-us/docs/unified_access_tokens.html) topic - About JWT-based authorization using unified access tokens (UATs), which includes how to configure UATs for TCM REST API and Tableau REST API.
- [Get tenant ID](https://help.tableau.com/current/api/cloud-manager/en-us/docs/tenant.html#get-tenant-id) section - How to find the `tenantID`, a requirement for many TCM REST API calls.
- [About configuring SAML authentication](https://help.tableau.com/current/api/cloud-manager/en-us/docs/authentication.html#about-configuring-saml-authentication-in-tableau-cloud-manager) section - About configuring SAML authentication for TCM users and Tableau Cloud site users.
- Added access scopes to methods that support authorization with UAT JWTs. This update is made in conjunction with access scope updates to the [Tableau REST API](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_whats_new.htm).
- Published [Tableau Cloud Manager REST API Postman](https://www.postman.com/salesforce-developers/salesforce-developers/folder/h3ksyyu/tableau-apis?action=share&creator=0&ctx=documentation) collection.

#### [Authentication methods](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Authentication-Methods)

- [Create unified access token configuration](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Authentication-Methods/operation/createUatConfiguration)
- [Get unified access token configuration](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Authentication-Methods/operation/getUatConfiguration)
- [List unified access token configurations](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Authentication-Methods/operation/getUatConfigurations)
- [Delete unified access token configuration](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Authentication-Methods/operation/deleteUatConfiguration)
- [Update unified access token configuration](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Authentication-Methods/operation/updateUatConfiguration)
- [Sign in with unified access token](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Authentication-Methods/jwtLogin)
- [Revoke unified access token JWT](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Authentication-Methods/operation/createUatRevocationRecords)
- [List revoked unified access token JWT](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Authentication-Methods/operation/getUatRevocationRecords)
- [Delete revoked unified access token JWT](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Authentication-Methods/operation/deleteRevocationRecord)
- [Sign Out](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Authentication-Methods/operation/revokeSessionId)

#### [Single sign-on methods](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Single-Sign-on-Methods)

- [Create SAML configuration](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Single-Sign-on-Methods/operation/createSamlConfiguration)
- [Update SAML configuration](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Single-Sign-on-Methods/operation/updateSamlConfiguration)
- [Get SAML configuration](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Single-Sign-on-Methods/operation/getSAMLConfiguration)
- [Delete SAML configuration](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Single-Sign-on-Methods/operation/deleteSAMLConfiguration)
- [Get SAML logs](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Single-Sign-on-Methods/operation/getAdminLogs)

### October 2025 updates

The following methods and updates were made available in October 2025:

- [Get activity logs for site](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Administrative-Methods/operation/getActivityLogForSite) - Gives you site activity captured by activity log.
- [List activity logs for site](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Administrative-Methods/operation/getSiteActivityLogListForSite) - Gives you a list of activity log files that contain site activity captured by activity log.

### August 2025 updates

The following methods and updates were made available in August 2025:

- [Update site name and content url](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Site-Methods/operation/renameSite) - Enables administrators to change the name or content URL (subdomain name) of a site.

### March 2025 updates

The following methods and updates were made available in March 2025:

- [Create or update OIDC configuration](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Single-Sign-on-Methods/operation/createOrUpdateOIDCConfiguration) - Lets you configure OpenID Connect (OIDC) authentication for your Tableau Cloud Manager users, in addition to Google and Salesforce authentication.

### January 2025 updates

The following methods and updates were made available in January 2025:

- [List activity logs for tenant](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Administrative-Methods/operation/getActivityLogFileListForTenant) - Gives you the paths to activity log files that can be used to generate download urls for those files.
- [Get activity logs for tenant](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Administrative-Methods/operation/getActivityLogForTenant) - Lets you specify the activity log paths to generate URLs you can use to download the logs.
- Clarification: For methods that deleting users in cases where the user owns content within the tenant. See [Delete tenant user](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/User-Methods/operation/deleteUser) and [Batch delete tenant users](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/User-Methods/operation/deleteUsers).

### December 2024 updates

The following methods were made available in December 2024:

- [List tenant location](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Administrative-Methods/operation/getLocations) - Get details of the Tableau pod instances and regions where a tenant can be hosted.
- [Accept tenant terms and conditions](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Administrative-Methods/operation/acceptTermsAndConditions) - Accept the terms and conditions for the specified tenant.

### Fall 2024: TCM REST API release

The following methods were made available in the general availability release of TCM:

#### [Administrative methods](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Administrative-Methods)

- [List regions](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Administrative-Methods/operation/getRegions)
- [List user data for tenant sites](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Administrative-Methods/operation/getAllSitesAggregates)
- [Get user data for site](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Administrative-Methods/operation/getSiteAggregate)
- [Get user data for tenant](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Administrative-Methods/operation/getTenantLicenseConsumption)
- [Get session information](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Administrative-Methods/operation/getUserInfoForSelf)

#### [Authentication methods](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Authentication-Methods)

- [Create personal access token](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Authentication-Methods/operation/createPersonalAccessToken)
- [List personal access tokens](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Authentication-Methods/operation/listPersonalAccessToken)
- [Revoke personal access token](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Authentication-Methods/operation/revokePersonalAccessToken)
- [Sign in](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Authentication-Methods/operation/personalAccessTokenLogin)

#### [Single sign-on methods](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Single-Sign-On-Methods)

- [List authentication methods](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Single-Sign-on-Methods/operation/getResourceAuthConfiguration)
- [Create or update OIDC configuration](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Single-Sign-on-Methods/operation/createOrUpdateOIDCConfiguration)
- [Delete OIDC configuration](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Single-Sign-on-Methods/operation/deleteOIDCConfiguration)
- [Get OIDC configuration](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Single-Sign-on-Methods/operation/getOIDCConfiguration)

#### [Site methods](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Site-Methods)

- [Create site](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Site-Methods/operation/createSite)
- [List sites](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Site-Methods/operation/getSites)
- [Get site](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Site-Methods/operation/getSite)
- [Suspend site](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Site-Methods/operation/deleteOrSuspendSite)
- [Update license limit for site](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Site-Methods/operation/updateLicenseQuotaForSite)
- [Create project](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Site-Methods/operation/createProjectOnSite)
- [Reactivate suspended site](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Site-Methods/operation/reactivateSuspendedSite)

#### [Tenant methods](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Tenant-Methods)

- [Get tenant uniqueness](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Tenant-Methods/operation/areTenantNameAndEncodeUriUnique)
- [Get tenant](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/Tenant-Methods/operation/getTenant)

#### [User methods](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/User-Methods)

- [Add tenant user](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/User-Methods/operation/createUserWithMultiRole)
- [List tenant users](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/User-Methods/operation/getUsers)
- [Batch import users with .gzip](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/User-Methods/operation/bulkUserImport)
- [Batch delete tenant users](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/User-Methods/operation/deleteUsers)
- [Batch get tenant users](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/User-Methods/operation/getUsersByUserIds)
- [Delete user](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/User-Methods/operation/deleteUser)
- [Get tenant user](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/User-Methods/operation/getUser)
- [Update role and language for tenant user](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/User-Methods/operation/modifyUserWithMultiRole)
- [List status for user job](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/User-Methods/operation/getBulkOperationDetails)
- [Get user information](https://help.tableau.com/current/api/cloud-manager/en-us/reference/index.html#tag/User-Methods/operation/getUserResourcesByUsername)