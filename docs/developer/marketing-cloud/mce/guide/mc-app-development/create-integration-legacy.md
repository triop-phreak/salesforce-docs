---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65ce153fa44b1ca4b5ee606b5b684d6b595cb723d3e2c29d02f1ca9d818f714d
title: Create an API Integration in Legacy Packages
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-app-development/create-integration-legacy.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/create-integration-legacy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ad657cee29527bdf191b5198b5fc3c98520e94d1dc6bccd39dad3f9d19512bf
products:
  - Marketing Cloud Engagement
---
# Create an API Integration in Legacy Packages

**note:** The ability to create legacy packages was deprecated in August 2019. All new packages are enhanced packages.

1. Navigate to an existing legacy package.

2. Under Components, click **Add Component**.

3. Select **API Integration**.

4. Assign the appropriate scope for your integration.

   - **Perform server-to-server requests** is automatically selected for all API Integrations.
   - If this package contains an app, select **Perform requests on behalf of the user**.
   - Select the scope for your API calls. Assign only the scope your package needs.

5. Save the component.

## Related Items

- [Installed Packages Scope](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/data-access-permissions.md)
- [Your Subdomain and Your Tenant's Endpoints](https://developer.salesforce.com/docs/marketing/marketing-cloud/mc-apis/your-subdomain-tenant-specific-endpoints.md)
